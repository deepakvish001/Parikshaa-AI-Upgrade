## Samasya

**Har row ke liye tay karo ki wo andar jaayegi ya nahi, aur school ko kya bataya jaayega.**

```text
Input
1
{"levels": {"no_phone": "warning", "no_name": "error", "bus_far": "warning"}, "rows": [{"row": 5, "found": ["no_phone"], "agreed": []}, {"row": 6, "found": ["no_name"], "agreed": []}, {"row": 9, "found": ["bus_far", "no_phone"], "agreed": ["no_phone"]}]}

Output
{"loaded": [5, 9], "messages": [[5, "warning", "no_phone"], [6, "error", "no_name"], [9, "warning", "bus_far"]], "stopped": [6]}
```

Phone ka na hona sirf warning hai, isliye row 5 andar jaati hai aur bataya jaata hai. Row 6 mein error hai. Row 9 mein ek warning school maan chuka hai, aur doosri uske liye nayi hai.

## Samasya samjho

- Level officer ki table se aata hai, tumhare code se nahi.
- `agreed` school ki aawaz hai, aur wo sirf warnings ke liye chalti hai.
- Ruki hui row apni warnings bhi batati hai, taaki ek hi baar mein sudhaar ho jaaye.

> **Note:** Kisne maana aur kab, ye bhi rakho. Saal bhar baad koi poochhega ki phone khaali kyun hai.

## Hal tak pahuncho

### Example 1: teen codes wali ek row

Mile hain `bus_far` (warning), `twice` (error) aur `height_odd`, jo table mein nahi hai. Errors hain `twice` aur `height_odd`, warning hai `bus_far`. Row ruki, aur messages is kram mein aate hain: `twice`, `height_odd`, `bus_far`.

**Kyun ye example?** Ismein saare raaste hain: ek jaana hua error, ek jaani hui warning, aur ek code jo kisi ne nahi dekha.

### Brute force

Poori sheet ki ek lambi list banao jismein jagah, level aur kram ho, aur use sort karo. Phir usmein ruki hui rows dhoondo. Chalta hai, par jo pehle se lagbhag kram mein tha use sort karna padta hai.

### Optimal

Ek baar mein ek row lo. Har code ko `error` default ke saath dekho. Use row ke errors mein daalo, ya school ne na maana ho to warnings mein, ya kahin nahi. Errors hon to row ruki. Phir pehle errors aur unke baad warnings likho.

## Code likho

Input padho, `sort_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) per row for k codes hai aur extra space O(k) hai.

Aam galti: Anjaan code ko har `if` se nikal jaane dena. Naya check shukravaar ko live hota hai, aur uski baatein tab tak chup rehti hain jab tak koi table na khole.

**Faisla level se karo, aur anjaan ke saath sakht raho.**
