> **Rafiq, packing table, ki taraf se**
>
> Tuesday ko maine chaudah gifts ke liye **Book the courier** dabaya. Chaudah baar screen hari hui: "Booked". Van gyarah le gayi. Driver bola baaki teen uski list me hain hi nahi, aur list bhi dikhayi!
>
> Maine courier ko phone kiya. Wo kehte hain un teeno ko unhone kabhi book nahi kiya. Ek Leh ja raha hai.
>
> Aapke office se log dekhne ko kaha. Kehte hain usme kuch nahi hai. Shaant din tha.

**Pata lagao kyun, aur theek karo.** Page aur server ko aise baat karni chahiye:

`POST /orders/G-1041/book` courier se van maangta hai, aur jawab deta hai

| Courier | Status | Jawab | Order |
|---|---|---|---|
| `201`, ek slip | `200` | order | `"state": "booked"`, `"slip": "VAN-1"` |
| `422`, use ye parcel nahi chahiye | `422` | `{"error": "No van goes to 194101"}`, courier ke apne words | `packed` hi rehta hai, `slip` `null` hai |
| koi aur jawab, ya koi jawab nahi | `502` | `{"error": "The courier did not answer"}` | wahi |

- Jo order book nahi hua, use baad me phir dabaakar book kar sakte hain.
- Har fail hui booking par log me ek line aati hai, order ke number ke saath.
- Jo order pehle se booked hai: `200` aur order, aur courier se dobara nahi poochha jaata.
- Anjaan order: `404` aur `{"error": "No such order"}`.
- `GET /orders` saare orders dikhata hai.

`courier.js` courier ki jagah hai, aur `courier-day.json` batati hai ki aaj kya bigadta hai. Server `process.env.PORT` par sunta hai; package: `express`.
