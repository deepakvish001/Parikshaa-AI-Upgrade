## Samasya

**Har weekday ke ghante uske constant par rakho, aur har dukaan ko apni chhuttiyan jodne do.**

```text
Input                Output
9                    9 14 5 THU
day WED              62
new tailor           yes
week tailor          18
open tailor WED 13   34
wait tailor WED 15   51
wait tailor SAT 23   42
holiday tailor THU
week tailor
wait tailor WED 15
```

WED 14 baje band hota hai, isliye 15 baje se aadhi raat tak 9 ghante aur phir 9 aur: 18. THU chhutti ban jaaye to 24 ka poora din judta hai: 42.

## Samasya samjho

- Enum ka constant ek object hai. Wo data rakh sakta hai aur uske methods ho sakte hain, baaki objects ki tarah.
- Poore program mein `MON` ek hi hai. Us par jo likha, wo sabko dikhta hai.
- `closes` pehla ghanta hai jab dukaan phir band hai, isliye `closes - opens` khule ghanton ki ginti hai, SUN ke liye bhi.

> **Note:** Barabar ghante hone se din barabar nahi ho jaate: MON aur TUE do constants hain, data ek jaisa.

## Hal tak pahuncho

### Example 1: cycle ki dukaan

Iski chhutti FRI ko hai. THU ko 21 baje band hai. FRI chhutti hai, aur SAT 10 baje khulta hai: THU ke 3, FRI ke 24 aur SAT ke 10 ghante, kul 37.

**Kyun ye example?** Wait ek aise din ke upar se jaata hai jo market ke liye khula aur is dukaan ke liye band hai.

### Brute force

Har method mein dinon ka `switch` likho. Chalta hai, par WED ke ghante kai jagah bikhar jaate hain, aur nayi timing sab jagah badalni padti hai.

### Optimal

Constant ko bante waqt hi uske do ghante do. Phir `hoursOpen` aur `isOpenAt` ko din ke baare mein kuch poochna nahi padta. Dukaan chhuttiyon ka set rakhti hai aur baaki `Day` par chhodti hai. Wait ke liye wo ek ek ghanta aage badhti hai, aur ek hafte aur ek din ke baad ruk jaati hai.

```text
   Shop -----------------------> «enum» Day
   - holidays: set of Day  0..*  MON(9, 20) ... SUN(0, 0)
   + holiday(day)                - opens, closes
   + isOpen(day, hour)           + opens(), closes()
   + hoursAWeek()                + hoursOpen(), isOpenAt(hour)
   + waitFrom(day, hour)         + next()
```

## Code likho

Ek `Day` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Chhutti ko din par hi likh dena, jaise uske ghante 0 kar dena. Phir ek dukaan ki chhutti poora market band kar deti hai.

**Jo sabke liye sach hai wo constant par, jo ek ke liye sach hai wo object mein.**
