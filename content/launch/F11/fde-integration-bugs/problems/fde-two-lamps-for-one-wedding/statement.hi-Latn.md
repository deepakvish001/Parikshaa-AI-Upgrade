**Pata lagao ki ek order par do parcel kyun aate hain, aur server theek karo.**

Mr. Kurian ne ek brass lamp ke liye **Order** ek hi baar dabaya, aur do aaye. Warehouse kehta hai: "Aapne do orders bheje, aadhe second ke fark se." Hamari apni list me ek hi hai. Aisa tab hota hai jab warehouse ki line kharab ho.

**Order aise chalta hai**

`POST /carts/C-88/orders`, body `{"gifts": [{"gift": "Brass lamp", "to": "Kochi"}]}`, har gift warehouse se mangata hai. Jawab `201` aur `{"cart": "C-88", "orders": ["W-1"]}` hai, warehouse ke numbers gifts ke kram me.

1. Cart ka har gift warehouse me ek order hai, na do, na zero. Ek hi ghar ke do ek jaise lamp do gifts hain.
2. Warehouse busy ho, ya uska jawab na aaye, to hum phir koshish karte hain: ek gift ke liye kul teen. Teeno fail: `502` aur `{"error": "The warehouse does not answer"}`.
3. `502` ke baad, ya kuch na sunne par, shop ka page wahi cart kuch minute baad phir bhejta hai. Jo order ho chuka wo dobara order nahi hota; jawab aisa hai jaise sab pehli baar me ho gaya ho.
4. Cart ka number aur uske gifts nahi badalte. Koi gift nahi: `400`.

`warehouse.js` warehouse ki jagah hai aur uske rules batata hai; `line.json` batati hai ki line kab kharab hai. `GET /warehouse/orders` dikhata hai ki kya pack hoga. Server `process.env.PORT` par sunta hai; package: `express`.
