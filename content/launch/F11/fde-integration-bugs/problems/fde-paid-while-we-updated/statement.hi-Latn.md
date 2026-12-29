> **Firdaus, gift shop ke maalik, ki taraf se**
>
> Wednesday raat nau baje aapne naya version daala. Das second lage, aapne kaha kisi ko pata nahi chalega. Theek usi waqt gyarah logon ka payment page khula tha. Unka paisa mere account me hai, aur unka ek bhi order nahi hai. Jab unhone paise diye, payment page ko hamse "No such payment" suna.
>
> Thursday subah ka pehla order number 501 tha. Par 501 to hamare paas hai, Mrs. Iyer ka lamp! Ab yahan ek hi number ke do dabbe khade hain.
>
> Baaki sab dino me sab theek rehta hai.

**Pata lagao kyun, aur theek karo.** Shop aise chalti hai:

- `POST /checkout` `{"gift", "to", "price"}` payment kholta hai: `201` aur `{"session", "address"}`. Kuch kam ho: `400`.
- Kharidaar paise de deta hai to payment page `POST /payments/events` `{"type": "paid", "session": "…"}` bhejta hai. Hum order banate hain aur `200` aur `{"received": true}` dete hain. Page wahi event phir bhej sakta hai, kai din baad bhi: tab bhi `200`, aur doosra order nahi.
- Jo session humne kabhi khola hi nahi: `404` aur `{"error": "No such payment"}`.
- `GET /orders` orders ki list deta hai, sabse purana pehle: `{"no", "gift", "to", "price"}`. Number 501 se shuru hote hain aur ek-ek badhte hain. **Koi number kabhi do baar nahi milta**, wapas liye gaye order ka bhi nahi.
- `DELETE /orders/501` order wapas leta hai: `204`, anjaan: `404`.

Ye sab update ya bijli jaane ke aar-paar bhi sach rehna chahiye, kisi bhi pal. `box.js` ek value ko file me rakhta hai; server naya chalu ho to folder wahi rehta hai. Server `process.env.PORT` par sunta hai; package: `express`.
