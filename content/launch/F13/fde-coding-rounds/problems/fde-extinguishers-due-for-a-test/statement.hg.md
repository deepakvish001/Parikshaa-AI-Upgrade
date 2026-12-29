Har petrol pump ke liye gino ki `day` ko kitne fire extinguishers ka test baaki hai. **`due_by_site(client, day)` likho.**

80 pumps ki ek chain ye table har subah kiraaye wali firm ke system se banati hai. **Kam** number dena sabse badi galti hai: pump safe dikhta hai aur hota nahi.

**Client**

- `client.page(mark)` ek page maangta hai aur `status` wala dict lautata hai. Mark `None` se shuru karo. Status `200` ke saath `items` bhi hai, ek list, aur `next`, agle page ka mark, ya aakhri page ke baad `null` (Python me `None`). Fail hue jawab me kabhi-kabhi `retry_after` hota hai, seconds me.
- `client.sleep(s)` `s` second rukta hai.

**Jab page fail ho**

1. Status `429`, `500`, `502`, `503` ya `504`: **wahi page** dobara maango, **ek page ke liye lagataar zyada se zyada 4 tries**. Har nayi try se pehle `retry_after` second ruko agar diya ho, warna doosri, teesri aur chauthi try se pehle 1, 2 aur 4 second.
2. Status `410`: tumhara mark purana ho gaya. Pehle page se dobara shuru karo, **jo padha tha sab bhool jao**, aur tries zero se gino. Aisa sirf ek baar karo.
3. Koi aur status, doosra `410`, ya chauthi fail try kaam khatam kar deta hai.

**Kya gina jaata hai**

- Item me `id`, `site`, `version`, `test_by` (din, jaise `2026-05-01`, ya `null` agar kabhi test nahi hua) aur shayad `scrapped`: `true` hota hai.
- Padhte waqt list badalti rehti hai, isliye ek `id` kai baar aa sakta hai, doosre pages par bhi. Sirf **sabse bade `version`** wala item sach hai.
- Test baaki hai jab item scrapped nahi hai aur `test_by` `day` se **pehle** ka hai ya `null` hai.

`{"state": "done", "due": {site: number}}` **return karo**, sirf un sites ke saath jahan kam se kam ek baaki hai. Kaam beech me khatam hua ho to **koi table nahi**, balki ye dict do: `state`: `"stopped"`, `status`: aakhri status, aur `read`: pichhli shuruaat ke baad padhe alag-alag ids ki ginti.
