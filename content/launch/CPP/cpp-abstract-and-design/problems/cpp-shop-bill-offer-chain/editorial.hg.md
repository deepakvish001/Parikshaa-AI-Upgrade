## Samasya

**Aisa till kaise banayein jo offers ka koi bhi mix order mein lagaye?**

```text
Input            Output
2 4              1
10 25            2
free 1 3         63
pct 10           1
bill 2 1 3 2 2
used 1
```

Poora daam 80 hai. Free unit 10 ghatata hai, 70 bachta hai. Percentage 80 nahi, 70 dekhta hai aur 7 ghatata hai.

## Samasya samjho

- Har rule pehle wale rules ke baad bacha amount dekhta hai.
- Use ginti tabhi badhti hai jab sach mein paisa ghata ho.

> **Note:** hataaya hua number dobara nahi milta, isliye naya rule use nahi paata.

## Hal tak pahuncho

### Example 1: do offers ka order

100 ke bill par `pct 50` aur phir `flat 100 40`. Percentage 50 chhodta hai, jo 100 se kam hai, isliye flat offer kuch nahi deta aur 50 dene hain. Ulte order mein pehle 40 ghat-ta hai aur 60 ka aadha 30 bachta hai.

**Kyun ye example?** wahi do rules do alag bill dete hain.

### Brute force

Har offer ko kind word aur numbers ki tarah rakho, aur `checkout` mein word test karo. Chalta hai, par har naya offer till ko badalta hai, aur till har kind ke saath bada hota hai.

### Optimal

Till ko bas ek baat poochni hai: itna due ho to ye rule is bill se kitna ghatata hai? Yahi `Rule` ka pure virtual function hai. Har offer apne numbers ke saath use override karta hai. Till rules ko `unique_ptr` se own karta hai, isliye `drop` ek `erase` hai aur object apne aap destroy hota hai. Cut ko `due` tak ek hi jagah roka jaata hai aur ginti bhi wahin hoti hai. Paisa `long long` mein rakho.

## Code likho

Ek `Till` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * r * c) hai aur extra space O(r) hai.

Aam galti: har line ki quantity ko alag `k` se divide karna.

**Har rule se wahi sawaal poocho aur jawab object ko dene do.**
