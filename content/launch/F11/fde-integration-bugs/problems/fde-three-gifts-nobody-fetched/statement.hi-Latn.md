**Pata lagao ki fail hui bookings "Booked" kyun dikhti hain, aur server theek karo.**

Rafiq ne chaudah gifts ke liye **Book the courier** dabaya, aur har baar screen par "Booked" aaya. Van gyarah le gayi; courier kehta hai baaki teen usne kabhi book nahi kiye. Unme se ek Leh ja raha hai. Hamare log me iske baare me kuch nahi hai.

**Rules**

`POST /orders/G-1041/book` courier se van maangta hai, aur jawab deta hai

| Courier | Status | Jawab | Order |
|---|---|---|---|
| `201`, ek slip | `200` | order | `"state": "booked"`, `"slip": "VAN-1"` |
| `422`, use ye parcel nahi chahiye | `422` | `{"error": "No van goes to 194101"}`, courier ke apne words | `packed` hi rehta hai, `slip` `null` hai |
| koi aur jawab, ya koi jawab nahi | `502` | `{"error": "The courier did not answer"}` | wahi |

1. Jo order book nahi hua, use baad me phir dabaakar book kar sakte hain.
2. Har fail hui booking par log me ek line aati hai, order ke number ke saath.
3. Jo order pehle se booked hai: `200` aur order, aur courier se dobara nahi poochha jaata.
4. Anjaan order: `404` aur `{"error": "No such order"}`.
5. `GET /orders` saare orders dikhata hai.

`courier.js` courier ki jagah hai, aur `courier-day.json` batati hai ki aaj kya bigadta hai. Server `process.env.PORT` par sunta hai; package: `express`.
