## Samasya

**Handlers kaise likhe ki har throw ki gayi cheez ko apna jawab mile?**

```text
Input   Output
4       runs 4
0 4     review: beyond the rope 6
1 6     rule: too many bouncers 2
3 2     signal 7
8 7
```

Pehli ball kuch throw nahi karti, isliye `bowl` ke baad wali line runs return karti hai. Teesri ball ke length_error ka apna handler nahi hai, to `logic_error` wala use pakadta hai.

## Samasya samjho

- `out_of_range` aur `invalid_argument` dono `logic_error` ke type hain.
- `overflow_error` ek `runtime_error` hai, aur ye sab `exception` ke type hain.

> **Note:** int ya text kisi class se derive nahi hote, isliye `std::exception` unhe nahi pakadta.

## Hal tak pahuncho

### Example 1: galat jagah rakha handler

Maano `logic_error` wala handler sabse upar hota aur `bowl` `invalid_argument` throw karta. C++ pehla handler dekhta hai. `invalid_argument` ek `logic_error` hai, to wo fit ho jaata hai, aur jawab `rule` se shuru hota hai. Neeche wala behtar handler kabhi try nahi hota. Chhoti class upar ho to jawab `no ball` aata hai.

**Kyun ye example?** jawab handlers ke order se tay hota hai, is baat se nahi ki kaun zyada karib hai.

### Brute force

Ek baar `const std::exception&` catch karo aur `dynamic_cast` se har class poochho. Order wali dikkat wahi rehti hai, code lamba hota hai, aur `int` ko phir bhi apna handler chahiye.

### Optimal

Har family mein handlers chhote se bade ki taraf likho: `out_of_range` aur `invalid_argument`, phir `logic_error`; `overflow_error`, phir `runtime_error`; phir `exception`. Classes ke baad `catch (int n)` lagao, aur ant mein `catch (...)`, jo kuch bhi pakad leta hai par use padh nahi sakta. C++ `catch (...)` ko sirf aakhri handler ki jagah allow karta hai.

## Code likho

Input padho, `umpireCall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: base class ko derived class se upar rakhna; compiler sirf warning deta hai aur neeche wala handler bekaar ho jaata hai.

**Pehle chhota, baad mein bada, `...` sabse aakhir.**
