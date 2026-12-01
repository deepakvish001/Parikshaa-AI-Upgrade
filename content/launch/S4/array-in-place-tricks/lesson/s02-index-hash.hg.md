Maan lo array me n jagah hain, aur har value 1 aur n ke beech hai. To value v ka ek ghar hai: index v - 1. **Cyclic sort** swaps se har value ko ghar bhejta hai.

```text
i = 0
while i < n:
    j = a[i] - 1             # the seat of a[i]; compute it first
    if a[i] != a[j]: swap a[i] and a[j]
    else: i = i + 1          # a[i] is home, or its seat already holds a copy
```

O(n) kyun? Har swap 1 value ko hamesha ke liye uski seat par rakh deta hai, aur wo phir kabhi nahi hilti. To zyada se zyada n swaps hote hain, aur `i` ki n moves.

Test `a[i] != a[j]` hai, `i != j` nahi. Agar seat par pehle se wahi value hai, to swap kuch nahi badalta, aur loop kabhi khatam nahi hota.

Pass ke baad index k par k + 1 hona chahiye. Agar wahan kuch aur hai, to k + 1 gaayab hai, aur wahan ki value ek extra copy hai.

**Worked example 1** ise ek gym ki 9 locker keys par chalata hai: `5 2 9 2 7 1 5 3 4`. Isme 6 swaps lagte hain. Seats 6 aur 8 (indexes 5 aur 7) par 5 aur 2 hain. To keys 6 aur 8 gaayab hain, aur keys 5 aur 2 do baar aayi.

2nd hissa kachra sambhalta hai. Bus tokens `7 -2 3 1 12 2 0 5` me 1 se 8 ke bahar ki values hain, jinki koi seat nahi, to unhe chhod do. Phir pehla index k jahan k + 1 nahi hai, sabse chhota gaayab positive number deta hai: 4. Agar har seat sahi hai, to jawab n + 1 hai.

> **Note:** "n jagah me values 1 se n" is trick ka signal hai. Values 0 se n - 1 bhi waise hi chalti hain, value v index v par.
