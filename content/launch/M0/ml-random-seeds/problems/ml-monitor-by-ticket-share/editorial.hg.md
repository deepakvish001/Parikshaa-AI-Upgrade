## Samasya

**Har random number ke liye wo bachcha dhoondho jiske tickets ke hisse mein uski jagah aati hai.**

```text
Input                 Output
2                     0 0 2 2
3 4                   1 2 1
3 0 1
0.0 0.5 0.75 0.9375
3 3
0 2 6
0.0 0.25 0.125
```

Case 1 mein bachche 0 ka hissa 0 se 3 hai, bachche 1 ka kuch nahi, aur bachche 2 ka 3 se 4. Jagah 0 aur 2 pehle hisse mein hain, jagah 3 aur 3.75 aakhri mein.

## Samasya samjho

- Number `u` poori line ka ek bhaag batata hai, isliye use kul tickets se guna karte hain.
- Hisse mein uski pehli jagah aati hai, aakhri nahi, isliye kisi jagah ke do maalik nahi hote.
- Bina ticket wala bachcha jahan shuru hota hai wahin khatam, beech mein kuch nahi aata.

> **Note:** Jo numbers batate hain ki har choice ka kitna zor hai, unhe weights kehte hain. Yahan tickets hi weights hain, aur unka jod 1 hona zaroori nahi.

## Hal tak pahuncho

### Example 1: ek chhoti class

Tickets 2, 0, 3, 3 ke ant 2, 2, 5, 8 hain. `u` = 0.25 par jagah 2 hai. 2 se bada pehla ant 5 hai, to bachcha 2 monitor hai. `u` = 0.75 par jagah 6 hai aur pehla bada ant 8 hai: bachcha 3.

**Kyun ye example?** Jagah 2 ek border hai aur bina ticket wala bachcha theek usi par baitha hai.

### Brute force

Har ticket ke liye ek entry likho aur us jagah ki entry padh lo. 40,000 bachche aur har ek ke 10,000 tak tickets hon, to list mein 400 million entries ho sakti hain. Har din pehle bachche se phir jodna shuru karo to list nahi chahiye, par 40,000 din guna 40,000 bachche bahut zyada steps hain.

### Optimal

Sirf hisson ke ant kaam ke hain, aur running sum saare ant de deta hai. Wo kabhi ghatte nahi, isliye sorted search kuch hi steps mein jagah se bada pehla ant dhoondh leti hai. "Sach mein bada" dono khaas cases sambhaal leta hai: border wali jagah agle hisse mein jaati hai, aur khaali hissa chhoot jaata hai.

## Code likho

Input padho, `pick_monitors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m log n) hai aur extra space O(n) hai.

Aam galti: Aisa pehla ant dhoondhna jo bada ya barabar ho. Tab border wali jagah pichhle bachche ko mil jaati hai, aur `u` = 0 bina ticket wale bachche ko chun sakta hai.

**Tickets jodo, jagah par jao, aur uske aage ka pehla ant lo.**
