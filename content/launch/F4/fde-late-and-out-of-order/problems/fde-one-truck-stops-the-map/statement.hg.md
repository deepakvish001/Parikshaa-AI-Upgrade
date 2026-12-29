Ek fish exporter apne refrigerated trucks ko map par dekhta hai. Raat ke 2 baje map par saare trucks ruk gaye. Ek box ne temperature `"-1x8"` bheja tha. Hamara program us par gir gaya, phir se shuru hua, queue ke aage se wahi message uthaya, aur phir gira, subah tak.

**`drain(queue, handle, max_tries)` likho.** `queue` messages ka `collections.deque` hai (har message ek dict hai jiska apna `id` hai), sabse purana baayein. Aage wala message lo aur `handle(message)` call karo. Phir kya hota hai?

- Wo return kare: message ho gaya aur queue se nikal gaya.
- Wo `Unreadable` raise kare: ye message kabhi nahi chalega. Wo turant dead letters mein jaata hai.
- Wo `Down` raise kare: map service khud band hai, har message ke liye. Is message ko wapas **aage** rakho aur ruk jao. Ye call try mein nahi ginti.
- Wo **koi aur** exception raise kare (`Busy`, `KeyError`, …): baad mein chal sakta hai. Message queue ke **peeche** jaata hai. Par agar ye uska try number `max_tries` tha, to wo dead letters mein jaata hai.

Tab tak chalo jab tak queue khaali na ho ya service down na ho. Dead letters return karo, jis kram mein bane. Har ek dict hai:

- `message`: message bilkul waisa jaisa aaya tha, kuch joda nahi;
- `tries`: use kitne try mile, aakhri wala bhi gin kar;
- `reason`: uske aakhri exception ki class ka naam, `type(e).__name__`.
