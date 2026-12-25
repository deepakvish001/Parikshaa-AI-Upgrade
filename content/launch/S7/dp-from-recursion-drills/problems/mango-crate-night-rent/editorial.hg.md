## Samasya

**Ek baar me ek peti khareed bech kar sabse bada profit batao, jab rakhne ki har raat ka kiraya aur har sale par fee lagti hai.**

```text
Input       Output
5 1 2       4
3 6 2 9 8
```

2 par khareed kar 9 par bechne se ek raat ke kiraye aur fee ke baad 4 milte hain. Koi aur plan zyada nahi kamata.

## Samasya samjho

- `p_i` din i ka daam hai.
- Kiraya khareed aur sale ke beech har raat ka lagta hai, fee har sale par ek baar.
- Kuch na karne par 0 milta hai, to jawab kabhi negative nahi.

> **Note:** State: din aur peti haath me hai ya nahi. Transition: ruko, khareedo ya becho. Base case: din 1, bina peti paisa 0 aur peti ke saath −p_1.

## Hal tak pahuncho

### Example 1: badhte bazaar me chhota sa girna

Rent 1, fee 2 aur daam 2, 7, 6, 12 lo. Din 1 ke baad: free 0, held −2. Din 2: free 2, held −3. Din 3: free 2, held −4. Din 4: free = max(2, −5 + 12 − 2) = 5.

**Kyun ye example?** 7 par bechkar dobara khareedna ho ya girawat me rakhe rehna, dono 5 par khatam hote hain, aur do states inhe bina khaas rule ke tol leti hain.

### Brute force

Dino par recursion karo aur har din kaam ya intezaar try karo. Ye karib 2 ki power n plans hain, 100000 dino ke liye namumkin.

### Optimal

Din ke baad sirf do cheezein maayne rakhti hain: paisa aur peti haath me hai ya nahi. To har haalat ka best paisa rakho. Kal wali peti pehle ek raat ka kiraya deti hai. Phir use rakho, ya becho aur fee do; aur khaali haath wale paise se ruko ya khareedo. Do variables sab sambhal lete hain.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mango-crate-night-rent-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: do dino ke har uchhaal ko alag trade maankar jodna. Tab fee baar baar lagti hai.

**Din ke ant ki haalaton ke naam rakho, aur har ek ki ek best value.**
