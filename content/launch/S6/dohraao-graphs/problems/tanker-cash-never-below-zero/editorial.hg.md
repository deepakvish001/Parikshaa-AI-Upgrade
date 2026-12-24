## Samasya

**Box ko kabhi zero se neeche na le jaate hue village n par sabse zyada cash batao.**

```text
Input    Output
3 3 5    3
1 3 -9
1 2 4
2 3 -6
```

1 se 3 ki sadak 9 ki hai aur box me 5 hain, to wo band hai. Village 2 se uske paas 9 hote hain, 6 deti hai, aur 3 lekar pahunchti hai.

## Samasya samjho

- Har sadak `w` jodti hai, jo negative ho sakta hai.
- Sadak tabhi chalti hai jab cash 0 ya zyada rahe.
- `-2` ke liye aisa kamaane wala loop chahiye jo afford ho sake aur village `n` tak le jaye.

> **Note:** Zyada ameer hone se koi sadak band nahi hoti. Isliye har village par sirf sabse ameer arrival matter karta hai.

## Hal tak pahuncho

### Example 1: ek chhota loop jo aakhri sadak ka paisa deta hai

`c = 1` lo, sadak 1-2 me 2 milte hain, 2-1 me 1 lagta hai, aur 2-3 me 6. Shuru me village 2 par uske paas 3 hain. Har loop 1 jodta hai, to baad me wo 6 de sakti hai aur jitna chahe bacha sakti hai. Jawab `-2`.

**Kyun ye example?** Jo sadak pehle band lagti hai wo kuch loops ke baad khul jati hai.

### Brute force

Village aur cash ka har joda rakho. Lakhon wale amounts par ye karodon jode ban jate hain.

### Optimal

Har village ka best cash rakho aur saari sadkein baar baar relax karo, zero se neeche le jaane wali chhod kar. Kamaane wala loop na ho to n rounds me sab tik jata hai. Uske baad bhi badhne wali value aise loop ke aage hai, to use infinity kar do. 3n rounds tak chalao taaki infinity har pahunch wale village tak jaye.

## Code likho

Input padho, `mostCash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tanker-cash-never-below-zero-run]]

Time complexity O(n · m) hai aur extra space O(n + m) hai.

Aam galti: kisi bhi kamaane wale loop par `-2` de dena, chahe wahan se village `n` ka raasta na ho.

**Paise ki neeche wali seema sirf ye badalti hai ki kaun si sadak khuli hai, relax karne ka idea nahi.**
