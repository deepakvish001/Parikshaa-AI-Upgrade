## Samasya

**Aisi score line chuno jisse chhoote hue fraud aur galat ruke transfer ka kul kharch sabse kam ho.**

```text
Input                         Output
2                             0.400000 10.000000
4 100 10                      2.000000 5.000000
0.9000 0.4000 0.7000 0.2000
1 1 0 0
2 5 50
0.8000 0.3000
0 1
```

0.4 par dono fraud ruk jaate hain aur unke saath sirf ek sahi transfer, isliye cost 10 hai; kuch na rokne par 200 lagta.

## Samasya samjho

- Score line ke barabar ho tab bhi transfer rukta hai.
- Line `2.0` har score se upar hai: wo kuch nahi rokti.
- Cost barabar ho to sabse badi line jeetti hai, taaki kam log ruken.

> **Note:** Yahan accuracy galat lakshya hai. Hazaar transfer mein ek fraud ho to kuch na rokna 99.9 percent baar sahi hai aur sabse zyada paisa dubata hai.

## Hal tak pahuncho

### Example 1: chhoti dukaan ki ek shaam

Scores 0.9 (sahi), 0.6 (fraud), 0.5 (sahi), miss 30, noise 20. Kuch na rokne ki cost 30. Line 0.9 par 20 judta hai: 50. Line 0.6 par 30 ghatta hai: 20. Line 0.5 par 20 judta hai: 40. Jawab 0.6 hai, cost 20.

**Kyun ye example?** Isme cost pehle badhti hai aur baad mein girti hai, isliye pehli badhat par rukna galat hota.

### Brute force

Har score ke liye chhoote fraud aur galat rok dobara gino. 50,000 scores par ye 2.5 billion steps hain, bahut dheema.

### Optimal

Line ek transfer se neeche aati hai to sirf wahi transfer paala badalta hai. Fraud cost se `miss` ghatata hai aur sahi transfer `noise` jodta hai. Ghatte score ke kram mein lagao, kuch na rokne ki cost se shuru karo aur badlaav jodte jao. Barabar scores ek saath paala badalte hain, isliye har group ka sirf aakhri sum rakho. Pehli sabse kam value hi sabse badi line hai.

## Code likho

Input padho, `cheapest_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Barabar scores ke group ke beech mein sum padh lena. Koi line unmein se ek ko rok kar doosre ko nahi chhod sakti.

**Ek baar sort karo, phir har line sirf apne badlaav ka hisaab de.**
