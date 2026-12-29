Validation loss par early stopping ke saath train karo, aur end mein best weights wapas rakho.

**`train_until_tired(weights, one_epoch, epochs, patience, least)` likho.**

- `weights` 1-D float array hai. `one_epoch()` call karne se ek epoch train hota hai: wo **`weights` ko in place badalta** hai aur uske baad ka validation loss return karta hai.
- Zyada se zyada `epochs` epochs chalao, 1 se gine hue. Best loss infinity se shuru hota hai.
- Epoch **better** hai agar uska loss best loss minus `least` se strictly kam ho. Tab uska loss best loss banta hai. Best loss sirf tabhi badalta hai.
- Har doosra epoch thaka hua hai. **Lagaatar** `patience` thake epochs ke baad turant ruko: `one_epoch` dobara mat call karo.
- Loss `nan` bhi ho sakta hai. Aisa epoch thaka hua hai, better kabhi nahi.

End mein `weights` mein, usi array mein, wo values honi chahiye jo best epoch ke theek baad thi, training kaise bhi khatam hui ho. Koi epoch better na ho to pehle epoch se pehle wali values honi chahiye.

**Return karo** `(best_epoch, best_loss)`, ya `(0, np.inf)` agar koi epoch better nahi tha.
