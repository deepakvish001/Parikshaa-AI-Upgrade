`1` se `N` tak ke wo numbers gino jo screen ko khaali chhodte hain.

Screen shuru me khaali hai. Digit dabane par:

- agar **screen ka aakhri digit wahi** hai, to wo aakhri digit mit jaata hai (naya nahi likha jaata),
- warna naya digit aakhir me likh diya jaata hai.

Code bina leading zeros ka positive whole number hai, left se right ek-ek digit type hota hai. Aakhri digit ke baad screen khaali ho to wo **blank code** hai. `1221` blank hai: screen par `1`, phir `12`, phir `1`, phir kuch nahi. `1212` blank nahi hai.

**`1` se `N` tak ke blank codes ki ginti modulo `1000000007` lautao.** `N` me hazaaron digits ho sakte hain, isliye wo text me diya jaata hai.

Function `blankCodes(n)` likho (Python aur C me: `blank_codes`) jo `N` ko string leta hai.
