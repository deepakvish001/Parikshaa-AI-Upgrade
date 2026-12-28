## Samasya

**Har team size ke liye reviews un payments ko do jahan wo sabse zyada bachate hain, aur baaki ko pass ya block karo.**

```text
Input                Output
1                    320.0000 1 3 0
4 3 200 30 90        230.0000 1 2 1
1000 6000 100 8000   210.0000 1 1 2
50 10 20 90
0 1 5
```

Reviews ke bina loss 100 + 180 + 20 + 20 = 320 hai. Sabse achha review 90 bachata hai, agla 20, aur teesra kuch nahi.

## Samasya samjho

- Review ka muqabla pass aur block mein se behtar se hai, akele pass se nahi.
- Badi team ko apne saare reviews kharch karna zaroori nahi.
- Review hua payment us action ki ginti se nikal jaata hai jo uska pehle tha.

> **Note:** 90 percent wala 8000 rupaye ka payment sabse daraavna lagta hai, phir bhi use kisi ko dekhna nahi chahiye: block karne ka loss sirf 20 hai.

## Hal tak pahuncho

### Example 1: do payments, ek reviewer

Anger 100, fee 10, share 100. Payment A: 5000 rupaye, 90 percent. Pass ka loss 4500, block 10, review 10: bachat 0. Payment B: 120 rupaye, 50 percent. Pass ka loss 60, block 50, review 10: bachat 40. Reviewer ko B milta hai, aur kul loss 10 + 10 = 20 hai.

**Kyun ye example?** Bade amount aur bade risk ka faisla aasaan hai; shak wale ko insaan chahiye.

### Brute force

Har team size ke liye baar baar sabse achha payment dhoondho. 50,000 payments aur 20,000 team sizes par ye kabhi khatam nahi hota.

### Optimal

Limit na ho to har payment apna faisla khud karta hai. Review sirf apne payment ka loss badalta hai, isliye bachat seedhi judti hai aur sabse badi pehle aati hai. 2 ki team ka set 1 ki team ke set ko andar rakhta hai, isliye ek stable sort kaafi hai. Bachat ke aur pehle block hue payments ke running sums `min(team, useful)` par padhe jaate hain.

## Code likho

Input padho, `plan_for_teams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + q) hai aur extra space O(n + q) hai.

Aam galti: $r \cdot a$ se rank karna. Isse reviewer pakke fraud ke paas jaata hai, jinhe block lagbhag muft mein rok deta hai.

**Insaan ko wahan lagao jahan machine ka sabse achha faisla bhi mehnga hai.**
