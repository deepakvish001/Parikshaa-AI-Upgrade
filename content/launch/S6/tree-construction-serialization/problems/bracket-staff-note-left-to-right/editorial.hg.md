## Samasya

**Bracket note padho aur badges roll call order me print karo.**

```text
Input                Output
4(2(1)(3))(6()(5))   1 2 3 4 6 5
```

Badge 2 ke left me 1 aur right me 3 hai, to wo team 1 2 3 banti hai. Phir 4 aata hai, aur phir right team 6 5.

## Samasya samjho

- Ek number ek aadmi hai, aur uske baad ke groups pehle left team aur phir right team hain.
- `()` matlab left team khaali hai aur right team aage aa rahi hai.
- Badges repeat ho sakte hain, isliye log line me apni jagah se pehchane jaate hain.

> **Note:** Ek badge me kai digits ho sakte hain. Sabko milakar ek number padho.

## Hal tak pahuncho

### Example 1: sirf ek taraf right team

9(4()(7)) lo. Aadmi 9 khulta hai, phir aadmi 4. `()` batata hai ki 4 ki left team nahi, to 4 ko bulaya. Phir 7 khulta hai aur bina group ke band hota hai, to 7 ko bulaya. 4 wala group band hota hai, jo 9 ka pehla group hai, to 9 ko bulaya. Result 4 7 9.

**Kyun ye example?** Khaali jodi badalti hai ki pehle kaun aayega, aur galti aksar yahin hoti hai.

### Brute force

Brackets gin kar note ko do groups me kaato aur har hissa solve karo. Har level text ko dobara scan karta hai, to gehri chain me kharcha length guna depth hota hai.

### Optimal

Aadmi ko usi pal likh sakte ho jab uski left side khatam ho. Ye pal text me dikhta hai: `()` par, pehle group ke ant par, ya bina group wale aadmi ke ant par. Khule logon ke stack ke saath ek pass kaafi hai.

## Code likho

Input padho, `noteOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bracket-staff-note-left-to-rig-run]]

Time complexity O(length) hai aur extra space O(length) hai.

Aam galti: `()` ko ignore karna. Tab agla group left team gin liya jaata hai aur order palat jaata hai.

**Bracket record ko aksar tree banaye bina seedha use kar sakte ho.**
