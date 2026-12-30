## Samasya

**Servers ke circle par har account ka owner yaad rakho, aur har badlaav par theek wahi accounts batao jinka owner ab koi aur hai.**

```text
Input        Output
10           moved 0
101 2        asha jamun
join jamun   ravi jamun
put asha     nita jamun
put ravi     mohan jamun
put nita     vijay jamun
put mohan    nita jamun -> sal
put vijay    ravi jamun -> sal
join sal     vijay jamun -> sal
join ashok   moved 3
leave sal    asha jamun -> ashok
             mohan jamun -> ashok
             moved 2
             nita sal -> ashok
             ravi sal -> jamun
             vijay sal -> jamun
             moved 3
```

`sal` 13 aur 35 ke points ke saath aata hai aur unse theek pehle ke accounts leta hai. Jaate samay wo sab ek server par nahi jaate: `ravi` `jamun` ke paas jaata hai aur `nita` `ashok` ke paas.

## Samasya samjho

- Join sirf naye server ko bharta hai; do purane servers ke beech koi account nahi hilta.
- Leave sirf jaane wale ko khaali karta hai; baaki sab ke paas apna rehta hai.
- List ki har line copy hone wala data hai, isliye chhoti list hi circle ka poora maksad hai.

> **Note:** Ek point usi position par khade doosre server ke point ke peeche chhupa ho sakta hai. Uske paas kuch nahi hota, par wo wahan hai, aur doosre ke jaane par phir gina jaata hai.

## Hal tak pahuncho

### Example 1: chhupa hua point

`b` aur `a` dono 30 par khade hain. 25 ka account `a` ka hai. `a` jaata hai to wo usi position par `b` ka ho jaata hai, 60 wale agle point ka nahi.

**Kyun ye example?** Har position ka ek hi naam rakhne wala dict `b` ko bhool jaata hai, aur account galat server par jaata hai.

### Brute force

Har account se purane circle par aur naye circle par chalo, aur milao. 1000 accounts aur 1013 tak kadam ka matlab ek badlaav par das lakh kadam.

### Optimal

Jodon (position, name) ki sorted list rakho. Sorting tie ko khud suljha deti hai, aur koi chhupa point nahi khota. Leave sirf jaane wale ke accounts dekhta hai; join har account se poochta hai ki kya uska owner ab naya server hai. Phir hile hue accounts key se sort hote hain.

## Code likho

Ek `Ring` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log p) for join, O(own · log p) for leave, for p points hai aur extra space O(k + p) hai.

Aam galti: Jaane wale ke saare accounts ek padosi ko de dena. Har server ka ek point ho to ye sahi hai. Kai points par ye ek server par sab kuch laad deta, jisse bachne ke liye hi kai points hain.

**Ring par badlaav sirf un tukdon ko chhoota hai jo aaye ya gaye points ke bagal me hain.**
