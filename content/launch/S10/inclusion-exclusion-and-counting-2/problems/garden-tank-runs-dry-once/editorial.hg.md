## Samasya

**Wo orders gino jinme overdraw nahi hota aur kisi pal tanki khaali hoti hai.**

```text
Input   Output
2       1
1 1 1   5
0 3 2
```

h = 1, p = 1, q = 1 par orders daalo-nikaalo aur nikaalo-daalo hain. Sirf doosra level 0 tak jaata hai, to ginti 1 hai.

## Samasya samjho

- Level ek walk hai jisme p kadam upar aur q kadam neeche hain, shuruaat h se.
- Ye 0 se neeche kabhi nahi jaani chahiye.
- Ise 0 chhoona hai, shuru me ya aakhir me bhi chalega.

> **Note:** Agar q < h ho to tanki khaali nahi ho sakti. Agar h + p < q ho to koi nikaalna fail hoga.

## Hal tak pahuncho

### Example 1: do baalti aur ek chhota din

h = 2, p = 0, q = 2 lo. Ek hi order hai, nikaalo aur nikaalo. Wo level 0 par khatam hota hai aur neeche nahi jaata, to ginti 1 hai. Formula deta hai C(2, 0) - C(2, -1) = 1.

**Kyun ye example?** Khaali pal bilkul aakhri hai, jise laaparwah check chhod deta hai.

### Brute force

Daale hue, nikaale hue aur "khaali hui thi" wali states par chalo. Har din p · q ka kharcha, 10^12 tak.

### Optimal

Hume wo walks chahiye jinka sabse neecha level theek 0 hai: 0 tak pahunchne wali walks, minus -1 tak pahunchne wali. Level d tak pahunchne wali walks ginne ke liye d par pehli visit se pehle ka hissa mirror karo. Ab walk 2d - h se shuru hoti hai, aur bas ye chunna hai ki kaun se kadam upar hain. d = 0 par C(p + q, q - h) aata hai, aur d = -1 par C(p + q, q - h - 1). Sabse bade p + q tak factorials ek baar banao.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-tank-runs-dry-once-run]]

Time complexity O(N + t), N = largest p + q hai aur extra space O(N) hai.

Aam galti: wahi aam formula lagana jo sirf overdraw rokta hai. Wo un dino ko bhi ginta hai jab tanki me paani poore din raha.

**"Sabse neecha point theek 0" matlab "0 tak pahunchti" minus "-1 tak pahunchti".**
