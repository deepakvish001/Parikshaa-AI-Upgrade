## Samasya

**Kitne riders ke paas ticket hai, baaki kitna fine dete hain, aur har rider ko kaunsa letter milta hai?**

```text
Input   Output
3       1
1 0     70
0 0     OXX
0 1
```

Teen mein se ek rider ke paas ticket hai. Bina ticket bada 50 deta hai aur bina ticket bachcha 20, isliye fine 70 hai, aur letters `OXX` hain.

## Samasya samjho

- Dono flags text hain, numbers nahi.
- Fine do flags par depend karta hai, aur sirf bina ticket wale dete hain.
- Letters riders ke order mein hi rehte hain.

> **Note:** `bool("0")` `True` hota hai, isliye text flag ko seedha test nahi kar sakte.

## Hal tak pahuncho

### Example 1: gate par do riders

Pairs `("0", "1")` aur `("1", "1")` lo. Pehle mein `int("0") == 1` `False` hai: ginti 0 rehti hai, bachche ka rate 20 judta hai, aur `"XO"[False]` `X` hai. Doosre mein test `True` hai: ginti 1 ho jaati hai, koi fine nahi judta, aur `"XO"[True]` `O` hai.

**Kyun ye example?** isme truth value do baar number ki tarah use hoti hai, ek baar jod mein aur ek baar index mein.

### Brute force

Text ke chaar possible pairs ki table likho aur har ek ginti, fine aur letters mein kya jodta hai. Ye sahi hai aur tez bhi, par jaldi badhti hai: teesre flag ke liye aath rows chahiye hongi.

### Optimal

Test karne se pehle har flag ko `int` se badlo. `int(ticket) == 1` jaisa comparison `True` ya `False` deta hai, aur Python inhe 1 aur 0 maanta hai. Isliye `paid += has` bina `if` ke tickets ginta hai, aur `"XO"[has]` letter chunta hai. Bina ticket rider ke liye `int(child)` 20 aur 50 mein se chunta hai. Letters list mein jama karo aur ant mein ek baar join karo.

## Code likho

Input padho, `gate_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: text par `bool(ticket)` ya `if child:` likhna, jo `"0"` ke liye bhi true hota hai.

**Input ke text ko pehle sahi type mein badlo, aur yaad rakho ki `True` 1 gina jaata hai.**
