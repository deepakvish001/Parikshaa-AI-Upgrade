## Samasya

**Kram wale timetable me ek nayi booking daalo aur jitne slots wo chhooti hai sab merge karo.**

```text
Input   Output
5       4
1 2     1 2
4 6     4 11
8 11    14 15
14 15   18 20
18 20
5 9
```

Slot 1 se 2 minute 5 se pehle khatam hota hai, to waisa hi rehta hai. Slot 4 se 6 booking ke saath minutes share karta hai, aur 8 se 11 bhi. Sab milkar 4 se 11 bante hain. Slots 14 se 15 aur 18 se 20 baad me shuru hote hain.

## Samasya samjho

- Purane slots kram me hain aur koi minute share nahi karte.
- Dono end minutes shamil hain, isliye barabar end ka matlab overlap hai.
- Merged slot nayi booking se chauda ho sakta hai.
- Purane slots na hon to jawab sirf booking hai.

> **Note:** List pehle se kram me hai. Booking jodkar dobara sort karna bhi chalega, par wo is kram ko bekaar kar deta hai.

## Hal tak pahuncho

### Example 1: ek booking jo dono taraf phailti hai

Slots 2-5, 7-8, 12-16 aur booking 4-12 lo. Slot 2-5, 4 se pehle khatam nahi hota aur 12 se pehle shuru hota hai, to booking 2-12 ban jaati hai. Slot 7-8 uske andar hai. Slot 12-16 theek 12 par shuru hota hai, to booking 2-16 ban jaati hai. Result sirf ek slot 2-16 hai.

**Kyun ye example?** Start ek purane slot se aata hai, end doosre se, aur ek jagah sirf ek minute par milna hota hai.

### Brute force

Booking ko list me daalo aur dohrao: koi do slots dhoondo jo minute share karte hon aur unhe ek bana do. Har search saare pairs dekhti hai, jo 40000 slots par karib 800 million comparisons hain.

### Optimal

Slots teen blocks me bant-te hain. Pehle `b < s` wale: unhe copy karo. Phir `a <= e` wale: har ek booking ko chhoota hai, to `s = min(s, a)` aur `e = max(e, b)` karo. End `e` badh sakta hai, aur loop nayi value use karta hai. `[s, e]` jodo, aur baaki sab copy karo. Har slot ek baar padha jaata hai.

## Code likho

Input padho, `addBooking` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-slot-into-bay-timetabl-run]]

Time complexity O(n) hai aur extra space O(n) for the answer hai.

Aam galti: beech wale loop me `a < e` likhna. Tab jo slot sirf aakhri minute share karta hai wo alag reh jaata hai.

**Sorted list me naye slot se overlap karne wale slots hamesha ek hi block me saath baithte hain.**
