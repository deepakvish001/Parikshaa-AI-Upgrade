**`async def shoot(n, k, take, bell)` likho** jo `0` se `n-1` tak ke shots `k` cameras se chalaye aur har shot ke liye ek entry wali list return kare. `bell` ek `asyncio.Event` hai.

- `await take(i)` shot `i` leta hai. Ek saath **zyada se zyada `k`** takes chalte hain; shots apne numbers ke order mein shuru hote hain, har ek camera khaali hote hi.
- Take number return kare to wahi entry hai. Wo `Spoiled` raise kare to entry `"spoiled"` hai, aur baaki shots chalte rehte hain.
- Bell set hote hi chal rahe takes **cancel** karo: unki entry `"cut"` hai. Jo shots shuru nahi hue wo kabhi shuru nahi hote: unki entry `"never"` hai. Agar `shoot` bulate waqt bell pehle se set hai, to koi shot shuru nahi hota.
- Cancel hue take ko apna camera chhodne mein ek pal lagta hai. **Har camera khaali** hone par hi return karo.
- Bell se pehle saare shots ho jaayein to turant return karo. Bell kabhi na bhi baje.

Program apni clock chalata hai, asli waiting nahi. Bell ke time par pehle us pal khatam hone wale takes poore hote hain aur khaali cameras naye shots lete hain; phir bell set hoti hai.
