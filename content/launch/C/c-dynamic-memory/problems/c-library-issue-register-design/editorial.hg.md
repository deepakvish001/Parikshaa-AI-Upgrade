## Samasya

**Aisa register kaise design karte ho jisme owned titles ki lists bina title copy kiye jud jaayein?**

```text
Input       Output
8           bala 3 gita maps 5
1 asha      asha 0 - - 5
1 bala      held 0
2 0 gita
2 0 atlas
2 1 maps
4 0 1
6 1
6 0
```

Asha ki do wali list Bala ki ek se lambi hai, to wo pehle aati hai aur `maps` baad mein judta hai. Report pehla `gita`, aakhri `maps` dikhati hai. Do naam aur teen titles paanch string blocks hain.

## Samasya samjho

- Har naam aur title ka har pal ek hi maalik hai.
- Transfer sirf maalik badalta hai; strings ki ginti wahi rehti hai.
- Jaane par titles, list aur naam free hote hain.

> **Note:** transfer ke baad `from` ke paas size 0 wala list block reh sakta hai; wo baad mein use ya free hota hai.

## Hal tak pahuncho

### Example 1: aage peeche pass

Member 0 ke paas `x` aur `y` hain, member 1 ke paas kuch nahi. 0 se 1 transfer: 0 ki list lambi hai, to lists badal jaati hain aur kuch judta nahi. 1 se 0 transfer: phir badli. Memory mein koi string nahi hili.

**Kyun ye example?** lambi list khali wale ko dena ek book dene jitna hi sasta hai.

### Brute force

Transfer par har title copy karna sahi hai par jitni books utne naye blocks; 50000 books 50000 baar pass ho to arbon.

### Optimal

Member table aur har list do guna karke badhao. Borrow title ek baar copy karta hai. Transfer pehle lists badalta hai agar source lambi ho, phir source ke pointers jodta hai. Jo pointer chalta hai wo kam se kam do guni lambi list mein pahunchta hai, isliye saare transfers milakar saste hain.

## Code likho

Input padho, `reg_transfer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) in all hai aur extra space O(n) hai.

Aam galti: ek title do jagah free karna, ya jaane wale member ke titles bhoolna; har report ka held count pakad leta hai.

**Har block ka maalik tay karo, to transfer bas pointers badalna reh jaata hai.**
