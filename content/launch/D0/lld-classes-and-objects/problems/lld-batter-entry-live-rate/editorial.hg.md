## Samasya

**Batter ke aise number dikhao jo har waqt sahi hon, sudhaar ke baad bhi.**

```text
Input         Output
6             asha 0 0 0 0
batter asha   asha 5 3 1 166
card asha
ball asha 4
ball asha 1
ball asha 0
card asha
```

Koi ball nahi to rate 0. Balls 4, 1 aur 0 se 5 runs, ek boundary aur 500 ÷ 3 = 166.

## Samasya samjho

- Har ball ke runs asli baat hain. Kul runs, boundaries aur rate unse nikle hue nateeje hain.
- `correctBall` ek baat badalta hai, aur uske saath shayad teen nateeje.
- `isFasterThan` ko usi class ka doosra object milta hai aur wo usse wahi sawaal poochta hai.

> **Note:** Jo value doosri values se nikalti hai use derived value kehte hain.

## Hal tak pahuncho

### Example 1: chalk aur chhote board wala scorer

Balls 6 aur 2: 8 runs, ek boundary, rate 400. Umpire kehta hai 6 asal mein 4 tha. List 4, 2 ho jaati hai, aur board par ab 6 runs, ek boundary, rate 300 hai.

**Kyun ye example?** List mein ek badlaav kaafi tha; kisi ko total theek nahi karna pada.

### Brute force

Board ke har number ka ek field rakho. Phir har method ko sab theek karne padte hain: `correctBall` purane runs ghataye, naye jode, dono mein boundary dekhe aur rate phir nikaale. Ek line bhooli aur board jhooth bolta hai.

### Optimal

Sirf balls ki list rakho. `runs()`, `boundaries()` aur `strikeRate()` call hone par use padhte hain. Jo do methods kuch badalte hain wo ek ek line ke hain, aur calls ka koi bhi kram purana number nahi chhod sakta. Padhne mein balls par ek chakkar lagta hai, jo ek batter ke liye kuch nahi hai.

```text
   scoreboard ---------> BatterEntry
   name -> entry   0..*  - name
                         - balls: list of runs      the only stored facts
                         + addBall(runs)
                         + correctBall(number, runs)  -> true / false
                         + runs(), balls(), boundaries()   worked out
                         + strikeRate()                    worked out
                         + isFasterThan(other: BatterEntry)
```

## Code likho

Ek `BatterEntry` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b) for a question, O(1) for a ball hai aur extra space O(b) for b balls hai.

Aam galti: `addBall` mein strike rate nikaal kar rakh lena. Bina sudhaar wala har test pass hota hai, aur pehli sudhri hui ball par purana rate dikhta hai.

**Asli baatein rakho, nateeje nikaalo.**
