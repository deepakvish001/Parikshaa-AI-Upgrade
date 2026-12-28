## Samasya

**Ek purane log se teen tareekon se andaaza lagao ki har naye menu ko kitne stars milte, aur teesre se sabse achha chuno.**

```text
Input       Output
1           8.250000 4.714286 5.250000
4 2 2 2     4.687500 3.658537 3.375000
1 1 0.5 4   1
1 2 0.5 1
2 1 0.8 2
2 2 0.2 5
3 2
2 4
1 0
0 1
0.5 0.5
0.5 0.5
```

Menu 1 apni saari chance un snacks par lagata hai jinhe zyada stars mile, aur uski rows ka weight 2 aur 5 hai. Seedha estimate 8.25 to 5 stars se bhi upar hai; teesra 5.25 kehta hai aur phir bhi 3.375 se aage hai.

## Samasya samjho

- Row ki purani chance usi snack ki hai jo dikhaya gaya.
- Weight 0 ka matlab hai ki naya menu wahan wo snack kabhi nahi dikhata.
- Guess wala hissa har logged row ke period ke liye liya jaata hai, isliye busy periods zyada gine jaate hain.

> **Note:** Guess perfect ho to correction ka average 0 hai. Purani chances sahi hon to correction kharab guess ko theek kar deta hai. Average par dono mein se ek kaafi hai.

## Hal tak pahuncho

### Example 1: ek period ki do rows

Snack 1 chance 0.5 se dikha aur 4 mile; snack 2 chance 0.5 se dikha aur 2 mile. Ek menu snack 1 ko 0.75 se dikhata hai. Weights 1.5 aur 0.5 hain. A = (6 + 1)/2 = 3.5 aur B = 7/2 = 3.5. Dono guesses 3 hon to C = 3 + (1.5·1 − 0.5·1)/2 = 3.5.

**Kyun ye example?** Yahan saari chances balanced hain, isliye teeno ek jaise hain; asli log mein ye alag ho jaate hain.

### Brute force

Har menu aur row ke liye saare snacks ke guesses dobara jodo. 40 menus, 30,000 rows aur 20 snacks par ye 24 million steps hain.

### Optimal

`menus[:, period, snack]` har zaroori chance ek saath shape (M, n) mein deta hai. `p` se bhaag do, aur rows par sum se A aur B milte hain; zero sum ko sambhalo. Expected guess ki har menu aur period ke liye ek value hai, isliye ek baar nikaalo aur dekh lo. Uska aur weighted galti ka average C hai.

## Code likho

Input padho, `judge_menus` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(nM + MXS) hai aur extra space O(nM) hai.

Aam galti: Expected guess ka average logged rows ke bajaye periods par lena.

**Jo dekha use weight do, jo nahi dekha uska guess lo, aur jahan jaanch sako wahan guess ko theek karo.**
