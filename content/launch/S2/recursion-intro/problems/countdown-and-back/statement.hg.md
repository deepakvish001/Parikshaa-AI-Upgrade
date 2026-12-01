Hostel me chhat se ground floor tak ki seedhi me `n` steps hain, sabse upar wala `n` aur sabse neeche wala 1. Tanvi us par ek game khelti hai: wo step `n` se step 1 tak **neeche** utarti hai, aur har step par pair rakhte hi uska number bolti hai. Step 1 par wo mudti hai, aur step `n` tak **wapas upar** chadhti hai, har step chhodte waqt uska number phir bolti hai.

To step 1 **lagaatar do baar** bola jaata hai: ek baar pahunchte waqt aur ek baar chhodte waqt.

Tumhe `n` milta hai. **`n, n - 1, ..., 1` aur phir `1, 2, ..., n`, sab ek line me, single space se alag karke print karo.**

Isse ek recursive function se likho, bina loop ke:

- `downAndBack(n)` pehle `n` jodta hai, phir `n - 1` ka poora safar karta hai, phir `n` dobara jodta hai.
- Base case `n = 0` hai: koi step nahi bacha, to kuch nahi jodta.

Kam se kam ek step hamesha hota hai. Recursion zyada se zyada 5000 calls gehri jaati hai.
