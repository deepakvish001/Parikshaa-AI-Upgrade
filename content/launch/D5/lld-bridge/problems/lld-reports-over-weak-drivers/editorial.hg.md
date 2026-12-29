## Samasya

**Reports ek baar likho aur unhe taakatvar aur kamzor dono drivers par chalne do.**

```text
Input                 Output
9                     diary readAll 3
driver diary none     tea:110 rice:90
top best diary 2      diary readAll 3
total week diary      diary readAll 3
sale best 1 tea 40    now:70 before:90
sale best 2 rice 90   diary readAll 3
sale best 3 tea 70    2/rice/90 3/tea/70
lines best 1 3
lines week 3 3
rows best 2 3
```

Diary ke paas koi skill nahi, isliye `Report` khud din chunta hai aur amounts jodta hai. Reports ko pata nahi chalta.

## Samasya samjho

- `days` aur `sum` alag skills hain, isliye har ek ka apna sawaal hai.
- `sum` ke bina bhi total `readDays` kaam mein le sakta hai, kyunki wo `rowsBetween` se jaata hai.
- Driver seekh sakta hai, isliye `can` ka jawab sirf abhi ke liye sahi hai.

> **Note:** Is bridge ke dono hisse barabar nahi hain: abstraction doosre hisse ki kami poori karta hai.

## Hal tak pahuncho

### Example 1: kaagaz ki bill book jo baad mein app ban jaati hai

Book mein din 1 ke 5 aur din 2 ke 7 hain. Din 2 ki total report saari rows do baar padhti hai aur `now:7 before:5` deti hai. Driver `sum` seekh le to wahi report wahi texts `sumDays` ki do calls se deti hai.

**Kyun ye example?** Jawab wahi rehta hai, sirf reads badalte hain.

### Brute force

Har report `readAll` call kare aur baaki khud kare. Ye har jagah sahi hai, par taakatvar driver ek number ke liye saari rows deta hai, aur filter har report mein likha jaata hai.

### Optimal

`Report` ke teen kadam hain: `can` poocho, driver ko kaam do, ya khud karo. `totalBetween` `rowsBetween` par bana hai, isliye dono kamiyan ek hi baar poori hoti hain. `TotalReport` aur `TopReport` mein sirf unka apna niyam hai, aur wo driver ko kabhi nahi dekhte.

```text
        Report  -------- has a -------->  «interface» Driver
  record, rowsBetween, totalBetween       save, readAll, can
  lines (left open)                       readDays*, sumDays*
      ^            ^                              ^
      |            |                              |
  TotalReport   TopReport                Shelf (the program's)
                                         * only with the skill
```

## Code likho

Ek `Report` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows + items log items) for a question, less when the driver helps hai aur extra space O(rows) hai.

Aam galti: Constructor mein hi skills poochh lena, ya driver ki di hui list badal dena. Dono tab tak chalte hain jab tak driver na badle ya koi aur use na padhe.

**Kami ek class mein poori karo, taaki uske upar kisi ko uske baare mein jaanna na pade.**
