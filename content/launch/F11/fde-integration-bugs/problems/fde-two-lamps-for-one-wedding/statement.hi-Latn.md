> **Thomas Kurian, Kochi, ki taraf se**
>
> Apni bhatiji ki shaadi ke liye maine aapki site par ek brass lamp order kiya. **Order** maine ek hi baar dabaya, mujhe pakka yaad hai, kyunki page ne thoda waqt liya aur main ruka raha. Do lamp aaye, do dabbon me, aur courier ne dono ke paise maange!
>
> **Hamare office ne joda:** Warehouse kehta hai: "Aapne do orders bheje, aadhe second ke fark se." Hamari apni list me ek hi hai. Zyadatar kharidaaron ko ek hi dabba milta hai. Aisa un shaamon ko hota hai jab warehouse ki line kharab ho.

**Pata lagao kyun, aur theek karo.** Order aise chalta hai:

`POST /carts/C-88/orders`, body `{"gifts": [{"gift": "Brass lamp", "to": "Kochi"}]}`, har gift warehouse se mangata hai, aur jawab deta hai `201` aur `{"cart": "C-88", "orders": ["W-1"]}`, warehouse ke numbers gifts ke kram me.

- Cart ka har gift warehouse me ek order hai, na do, na zero. Ek hi ghar ke do ek jaise lamp do gifts hain.
- Warehouse busy ho, ya uska jawab na aaye, to hum phir koshish karte hain: ek gift ke liye kul teen. Teeno fail: `502` aur `{"error": "The warehouse does not answer"}`.
- `502` ke baad, ya kuch na sunne par, shop ka page wahi cart kuch minute baad phir bhejta hai. Jo order ho chuka wo dobara order nahi hota; jawab aisa hai jaise sab pehli baar me ho gaya ho.
- Cart ka number aur uske gifts nahi badalte. Koi gift nahi: `400`.

`warehouse.js` warehouse ki jagah hai aur uske niyam batata hai, `line.json` batati hai ki line kab kharab hai. `GET /warehouse/orders` dikhata hai ki kya pack hoga. Server `process.env.PORT` par sunta hai; package: `express`.
