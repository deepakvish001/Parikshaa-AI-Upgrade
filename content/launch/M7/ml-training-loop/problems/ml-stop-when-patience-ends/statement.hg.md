Relay coach team ko tab tak practice karata hai jab tak uska best time sudhar raha ho. Lagataar kuch din asli sudhaar na ho to practice khatam, aur team apne sabse achhe din ke plan par laut jaati hai. Training loop bhi **validation rows** ke loss ke saath yahi kar sakta hai, jinse model seekhta nahi hai.

**`train_until_tired(weights, one_epoch, epochs, patience, least)` likho.**

- `weights` 1-D float array hai. `one_epoch()` ko bulane par ek epoch ki training hoti hai: wo **`weights` ko wahin badalta hai** aur us epoch ke baad ka validation loss return karta hai.
- Zyada se zyada `epochs` epochs chalao, 1 se gin kar. Best loss infinity se shuru hota hai.
- Epoch **behtar** hai agar uska loss best loss minus `least` se strictly kam ho. Tab uska loss naya best loss hai. Best loss sirf isi case mein badalta hai.
- Baaki har epoch thaka hua hai. **Lagataar** `patience` thake epochs ke baad turant ruko: `one_epoch` ko phir mat bulao.
- Loss `nan` ho sakta hai, yaani number hi nahi. Aisa epoch thaka hua hai, behtar kabhi nahi.

Ant mein `weights` khud, wahi array, un values ko rakhe jo best epoch ke turant baad thi, training chahe jis wajah se khatam hui ho. Koi epoch behtar na ho to usme pehle epoch se pehle wali values honi chahiye.

`(best_epoch, best_loss)` return karo, ya `(0, np.inf)` agar koi epoch behtar nahi tha.
