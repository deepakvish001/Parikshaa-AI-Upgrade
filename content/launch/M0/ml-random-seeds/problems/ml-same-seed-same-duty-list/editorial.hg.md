## Samasya

**Seed wali machine se ek list nikalo, usi seed wali nayi machine se wahi list phir nikalo, aur phir pehli machine ko aage chalne do.**

```text
Input      Output
1          29 19 21 27
7 4 1 31   29 19 21 27
           18 24 26 7
```

Seed 7 wali machine A 29 19 21 27 deti hai. Seed 7 wali machine B ko wahi chaar dene hi hain. A apne chauthe number ke baad khadi hai, isliye aage 18 24 26 7 deti hai.

## Samasya samjho

- `seed` batata hai ki machine kahan se shuru hogi. Wo khud random numbers mein se ek nahi hai.
- `hi` kabhi nahi nikalta: roll numbers 1 se 30 ke liye hum `1` aur `31` likhte hain.
- `k` agar 4 hai to `more` mein machine A ke number 5 se 8 hote hain.

> **Note:** Isi wajah se log experiment ka seed likh kar rakhte hain. Koi bhi use dobara chala kar wahi numbers pa sakta hai.

## Hal tak pahuncho

### Example 1: do phone par ek gaana

Maan lo kisi seed wali machine 4, 9, 2, 7, 1, 5 aur aage aise hi deti hai, aur `k` 2 hai. First hai 4 9. Usi seed wali nayi machine shuru se chalti hai: phir 4 9. Purani machine do numbers de chuki hai, isliye wo 2 7 se aage badhti hai.

**Kyun ye example?** Do phone same gaana baja sakte hain. Doosre phone par gaana shuru karne se pehle phone ka gaana aage nahi khisakta.

### Brute force

Ek machine se ek baar mein `2k` numbers nikalo aur list ko beech se kaat do. Pehla aadha do sawaalon ka jawab hai aur doosra aadha `more` hai. Ye bhi utna hi tez hai, par isme machines dikhti nahi.

### Optimal

Machine A banao aur use variable mein rakho. Usse `first` nikalo. Usi seed se machine B banao aur `again` nikalo. Phir A se ek baar aur maango: use apni jagah yaad hai, isliye `more` naya hai. Aakhri do steps ka order matter nahi karta, kyunki A aur B alag hain.

## Code likho

Input padho, `duty_lists` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: Teesri list ke liye bhi nayi machine bana dena. Nayi machine hamesha shuruaat se chalti hai, isliye `more` sirf `first` ko dohrayega.

**Same seed aur same calls se same numbers milte hain; usi machine se phir maango to wo aage badhti hai.**
