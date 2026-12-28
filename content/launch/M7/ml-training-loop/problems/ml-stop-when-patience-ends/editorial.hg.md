## Samasya

**Tab tak train karo jab tak validation loss lagataar `patience` epochs tak sach mein na sudhre, aur best epoch ke weights ke saath khatam karo.**

```text
Input        Output
1            4 2 1.500000 3.000000 2.000000
2 6 2 0.25
1 0
2 1 1
1.5 1 1
1.25 1 1
1.25 1 1
0.5 1 1
0.25 1 1
```

Epoch 2 aakhri behtar epoch hai. Epoch 3 ka sudhaar theek 0.25 hai, jo kaafi nahi, aur epoch 4 kuch aur nahi sudhaarta. Isliye run 4 epochs ke baad epoch 2 ke weights ke saath rukta hai. List ke baad wale achhe losses kabhi dikhte hi nahi.

## Samasya samjho

- "Lagataar" zaroori hai: ek behtar epoch ginti ko wapas 0 kar deta hai.
- Best loss sirf behtar epoch par badalta hai, isliye chhote sudhaar jud sakte hain.
- Training `weights` ko wahin badalti hai, isliye use wapas bhi wahin theek karna hai.

> **Note:** Patience ek daav hai. Chhota patience time bachata hai par loss ke doosri baar girne se pehle rok sakta hai; bada patience epochs kharch karta hai. Saved weights intezaar ko surakshit banate hain.

## Hal tak pahuncho

### Example 1: ek dheema hafta

Losses 3, 2.5, 2.75, 2.25, 2.5, 2.5, patience 2 aur `least` 0. Epochs 1 aur 2 behtar hain. Epoch 3 thaka hua hai: 1. Epoch 4 behtar hai, isliye ginti phir 0. Epochs 5 aur 6 thake hue hain: ruko, best epoch 4, loss 2.25.

**Kyun ye example?** Beech ka ek thaka epoch run khatam nahi karta, lagataar do kar dete hain.

### Brute force

Har epoch ke baad saare purane losses dobara dekho aur weights ki har purani copy rakho. Ye dheema hai aur hazaaron copies ki memory maangta hai.

### Optimal

Chaar cheezein rakho: best loss, best epoch, weights ki copy aur thake epochs ki ginti. Behtar epoch sabko naya karta hai. Koi aur epoch ginti mein 1 jodta hai, aur `patience` par loop khatam. Loop ke baad `weights[:] = best` likho.

## Code likho

Input padho, `train_until_tired` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs * d) hai aur extra space O(d) hai.

Aam galti: Bina copy ke `best = weights` likhna. Dono naam wahi array dikhate hain, isliye "best" weights hamesha sabse naye hote hain.

**Copy yaad rakho, tay samay tak ruko, aur hamesha wapas lauto.**
