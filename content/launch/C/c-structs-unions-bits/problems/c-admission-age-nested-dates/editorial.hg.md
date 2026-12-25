## Samasya

**Do dates rakhne wala record kaise banate hain aur usse poore saal kaise nikaalte hain?**

```text
Input                  Output
2                      1 6
1 10 1 2015 5 6 2021   2 6
2 3 4 2016 7 7 2022    2
```

Roll 1 ka January wala birthday June 2021 tak ho chuka tha, isliye umar 2021 - 2015 = 6 hai. Roll 2 bhi 6 ka hai, aur uski birth date baad ki hai, isliye wahi sabse chhota hai.

## Samasya samjho

- `birth` aur `joined` struct ke andar struct hain, isliye year `s.birth.year` likha jaata hai.
- Saal tabhi ginte hain jab us saal ka birthday aa chuka ho.

> **Note:** sabse chhota bachcha birth dates se milta hai, umar se nahi.

## Hal tak pahuncho

### Example 1: ek din pehle

14 7 2016 ko paida bachcha 13 7 2022 ko join karta hai. Saalon mein antar 6 hai. Joining month birth month ke barabar hai, aur 13, 14 se pehle hai, isliye chhata birthday abhi ek din door hai. Umar 5 hai.

**Kyun ye example?** sirf month dekhne se pata nahi chalta ki birthday baaki hai.

### Brute force

Birth date se shuru karke ek ek saal birthday gino jab tak agla joining date ke baad na ho. Sahi hai par har saal par loop chalta hai.

### Optimal

Pehle `Date` declare karo, phir `Student` usi type ke do members ke saath. Umar ke liye saal ghatao aur ek kam karo jab joining month chhota ho, ya month barabar ho aur joining day chhota ho. Isse 29 February wala bachcha baaki saalon mein 1 March ko saal poora karta hai, kyunki 28 February, 29 February se pehle aati hai. Do dates compare karne ke liye year se tay karo; year barabar ho to month se; phir day se. Program `s.birth` ko poore `Date` ki tarah pass karta hai.

## Code likho

Input padho, `age_at_joining` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: year ya month se order tay hone ke baad bhi days compare karna, jisse 1 1 2014, 30 12 2013 se pehle maan li jaati hai.

**Chhota struct bade ke andar rakho, aur dates ko sabse bade hisse se neeche compare karo.**
