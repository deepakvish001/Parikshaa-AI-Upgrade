**Ek housing society ke liye teen tarah ke messages aur do channels likho**, taaki koi bhi message kisi bhi channel par ja sake.

Teen interfaces diye hue hain: `Wire` jisme `put(line)` hai, `Channel` jisme `send(to, text)` hai, aur `Message` jisme `send(to, text)` aur `waiting(to)` hain. Dono `send` methods true ya false dete hain.

Channels wire par lines daalte hain aur true dete hain:

- `SmsChannel(wire)`: text ko 16 characters ke parts mein kaat-ta hai (aakhri chhota ho sakta hai) aur har part ke liye kram se `sms to [part]` daalta hai.
- `MailChannel(wire)`: ek line `mail to n [text]` daalta hai, jahan `n` text ke characters ki ginti hai.

Messages ek channel ke saath bante hain:

- `PlainMessage(channel)`: text channel ko ek baar deta hai aur uska jawab lautata hai.
- `UrgentMessage(channel, tries)`: channel ko `URGENT text` deta hai jab tak jawab true na ho, zyada se zyada `tries` baar. Batata hai ki kaam hua ya nahi.
- `DigestMessage(channel, size)`: har insaan ke texts alag rakhta hai. Jab tak `to` ke liye, naye ko milakar, `size` se kam texts ruke hain, wo kuch nahi bhejta aur true deta hai. Warna `to` ke saare ruke texts, sabse purana pehle, ` / ` se jodkar channel ko ek baar deta hai aur uska jawab lautata hai. True par wo ruke hue nahi rehte. False par **sab ruke rehte hain**, aur `to` ka agla text phir koshish karta hai.

`waiting(to)` batata hai ki ek insaan ke kitne texts ruke hain. `Message` mein wo `0` hai; sirf digest use badalta hai.

Program ke paas teesra channel hai, `RadioChannel`, jo kabhi kabhi fail hota hai.
