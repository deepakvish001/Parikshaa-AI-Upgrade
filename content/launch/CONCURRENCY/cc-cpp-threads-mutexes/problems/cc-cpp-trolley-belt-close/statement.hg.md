Railway parcel office ke belt par sirf `cap` parcels ki jagah hai. Loaders parcels rakhte hain aur porters utaarte hain, sab apne apne threads mein. Shaam ko belt **close** hota hai.

**Class `ParcelBelt` likho.**
- `ParcelBelt(int cap)` khaali belt banata hai.
- `bool push(int x)` belt bhara ho to wait karta hai, phir `x` ko aakhir mein jodta hai aur `true` deta hai. Belt closed ho, wait ke dauraan bhi, to kuch nahi jodta aur `false` deta hai.
- `bool pop(int& x)` belt khaali aur open ho to wait karta hai, phir sabse purana parcel `x` mein nikaalta hai aur `true` deta hai. `false` sirf tab deta hai jab belt **closed aur khaali** ho.
- `void close()` belt band karta hai aur har wait karne wale ko jagata hai.

Har din ke liye program checks print karta hai: ek normal din, ek bhara belt jo bina porters ke band hota hai, aur khaali belt par wait karte porters jab wo band hota hai. Koi hamesha ke liye soya rahe to wo `STUCK` print karta hai.
