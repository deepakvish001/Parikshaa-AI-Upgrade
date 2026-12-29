**`Photo` aur `Album` classes likho**, taaki ek baar badla hua caption har us album mein badal jaaye jisme wo photo hai.

`Photo(caption)`:

- `caption()` caption deta hai, `setCaption(text)` use badalta hai.

Do photos ka caption ek jaisa ho sakta hai aur phir bhi wo do photos hain: objects ko milao, unke words ko nahi.

`Album()` khaali shuru hota hai:

- `add(photo)` photo ko aakhir mein rakhta hai aur true deta hai; photo pehle se is album mein ho to false.
- `remove(photo)` use nikaalta hai aur true deta hai; is album mein na ho to false. Is album ka uska note hamesha ke liye gaya.
- `setNote(photo, text)` photo ko **sirf is album ke liye** ek note deta hai (doosra note pehle ki jagah leta hai) aur true deta hai; photo is album mein na ho to false. Photo khud nahi badalti.
- `captions()` har photo ka ek text deta hai, album ke kram mein: is album mein uska note ho to wo, warna photo ka is waqt ka caption.
- `setCover(photo)` cover chunta hai aur true deta hai; photo is album mein na ho to false.
- `cover()` chuna hua `Photo` object deta hai. Koi chuna na ho, ya chuna hua baad mein nikal gaya ho, to pehli photo. Khaali album ke liye null (Python mein `None`).
- `copy()` naya album deta hai jisme wahi photos, kram, notes aur chuna hua cover hai. Photos **wahi objects** hain, copies nahi. Uske baad dono album apne raaste jaate hain: ek mein add, remove, note ya cover doosre ko nahi chhoota.

Python mein methods ke naam `set_caption`, `set_note` aur `set_cover` hain.
