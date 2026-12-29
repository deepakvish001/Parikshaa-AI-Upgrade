**Pata lagao ki update me paid orders kyun kho jaate hain aur order number kyun dohraata hai, aur server theek karo.**

Gift shop ka naya version das second me daala gaya. Gyarah kharidaaron ka payment page khula tha; unka paisa aa gaya, par page ko hamse "No such payment" mila aur order nahi bana. Agle order ko number 501 mila, jo Mrs. Iyer ke order ka pehle se tha. Baaki dino me sab theek rehta hai.

**Shop aise chalni chahiye**

1. `POST /checkout` `{"gift", "to", "price"}` payment kholta hai: `201` aur `{"session", "address"}`. Kuch kam ho: `400`.
2. Kharidaar paise de deta hai to payment page `POST /payments/events` `{"type": "paid", "session": "…"}` bhejta hai. Hum order banate hain aur `200` aur `{"received": true}` dete hain. Page wahi event phir bhej sakta hai, kai din baad bhi: tab bhi `200`, aur doosra order nahi.
3. Jo session humne kabhi khola hi nahi: `404` aur `{"error": "No such payment"}`.
4. `GET /orders` orders ki list deta hai, sabse purana pehle: `{"no", "gift", "to", "price"}`. Number 501 se shuru hote hain aur ek-ek badhte hain. **Koi number kabhi do baar nahi milta**, wapas liye gaye order ka bhi nahi.
5. `DELETE /orders/501` order wapas leta hai: `204`. Anjaan: `404`.

Ye sab update ya bijli jaane ke baad bhi sach rehna chahiye, chahe wo kisi bhi pal ho. `box.js` ek value ko file me rakhta hai; server naya chalu ho to folder wahi rehta hai. Server `process.env.PORT` par sunta hai; package: `express`.
