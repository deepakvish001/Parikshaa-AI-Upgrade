80 petrol pumps ki ek chain ek firm se fire extinguishers kiraaye par leti hai, aur firm ka system unki list page by page deta hai. Safety ki zimmedaar Ms. Rezwana ko har subah ek table chahiye: har pump par kitne extinguishers ka test baaki hai? Sabse bura hai unhe **kam** number dena: pump safe dikhta hai aur hota nahi.

**`due_by_site(client, day)` likho.** `client` tumhe diya gaya hai:

- `client.page(mark)` ek page maangta hai aur `status` wala dict lautata hai. Mark `None` se shuru karo. Status `200` ke saath `items` bhi hai, ek list, aur `next`, agle page ka mark, ya aakhri page ke baad `null` (Python mein `None`). Kabhi kabhi fail hue jawab mein `retry_after` hota hai, seconds mein.
- `client.sleep(s)` `s` second rukta hai.

**Jab page fail ho.** Status `429`, `500`, `502`, `503` ya `504` ke baad **wahi page** dobara maango, **ek page ke liye lagataar zyada se zyada 4 tries**. Har nayi try se pehle `retry_after` second ruko agar diya ho, warna doosri, teesri aur chauthi try se pehle 1, 2 aur 4 second. Status `410` ka matlab hai ki tumhara mark purana ho gaya: pehle page se dobara shuru karo, aur **jo padha tha sab bhool jao**; tries bhi zero se shuru hoti hain. Aisa sirf ek baar karo. Koi bhi aur status, doosra `410`, ya chauthi fail try kaam ko khatam kar deta hai.

**Kya gina jaata hai.** Item mein `id`, `site`, `version`, `test_by` (din, jaise `2026-05-01`, ya `null` agar kabhi test nahi hua) aur shayad `scrapped`: `true` hota hai. Tumhare padhte padhte list badalti hai, isliye ek hi `id` kai baar aa sakta hai, doosre pages par bhi: sirf **sabse bade `version`** wala item sach hai. Uska test baaki hai jab wo scrapped nahi hai aur `test_by` `day` se **pehle** ka hai ya `null` hai.

`{"state": "done", "due": {site: number}}` return karo, sirf un sites ke saath jahan kam se kam ek baaki hai. Agar kaam beech mein khatam hua, to aisa dict return karo: `state`: `"stopped"`, `status`: aakhri status, aur `read`: pichhli shuruaat ke baad padhe alag alag ids ki ginti, aur **koi table nahi**.
