Ek phone company ke billing office me ek ajeeb purana keypad hai jiski screen shuru me khaali hoti hai. Jab tum koi digit dabate ho:

- agar **screen ka aakhri digit wahi** digit hai, to wo aakhri digit mit jaata hai (aur naya digit nahi likha jaata),
- warna naya digit aakhir me likh diya jaata hai.

Ek clerk code type karta hai, jo bina leading zeros ka ek positive whole number hai, left se right ek-ek digit. Agar aakhri digit ke baad screen khaali ho to wo **blank code** hai. Jaise, `1221` blank hai: screen par `1`, phir `12`, phir `1`, phir kuch nahi. `1212` blank nahi hai.

**`1` se `N` tak ke numbers me kitne blank codes hain, gino.** Ginti modulo `1000000007` print karo.

`N` me hazaaron digits ho sakte hain, isliye wo text ke roop me diya jaata hai.

Function `blankCodes(n)` likho (Python aur C me: `blank_codes`) jo `N` ko string lekar ginti lautaye.
