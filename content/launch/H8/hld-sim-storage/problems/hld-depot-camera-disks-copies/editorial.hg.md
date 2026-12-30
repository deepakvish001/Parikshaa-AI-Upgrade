## Samasya

**Aisa disk type, disks ki ginti aur copies ki ginti dhoondo jo recordings ko surakshit rakhein, rack me aayein aur budget me rahein.**

```text
Input
2
{"cameras": 20, "gb_day": 10, "years": 1, "types": [[4, 9000, 2], [16, 24000, 2]], "rebuild_gb": 500, "loss_one_in": 1000000, "slots": 60, "budget": 420000}
{"cameras": 20, "gb_day": 10, "years": 1, "types": [[4, 9000, 2], [16, 24000, 2]], "rebuild_gb": 500, "loss_one_in": 1000000, "slots": 40, "budget": 440000}

Output
{"type": 0, "disks": 46, "copies": 2}
space:ok apart:ok loss:ok rack:ok cost:ok
{"type": 1, "disks": 18, "copies": 3}
space:ok apart:ok loss:ok rack:ok cost:ok
```

Chhoti disks 2 copies me loss limit tak pahunchti hain; jab rack unke liye chhota ho, to 3 copies wali badi disks kaam aati hain.

## Samasya samjho

- Har nayi copy poore data ki jagah phir se leti hai, isliye suraksha badhane ka ye sabse mehenga tareeka hai.
- Rebuild ka samay utna hi maayne rakhta hai jitna disk ka achha hona.
- `disks` saari copies ko milakar hai, har copy ke liye alag nahi.

> **Note:** Loss ka formula maanta hai ki disks alag alag fail hoti hain. Depot me aag lage to saari copies ek saath jaati hain, isliye asli plan ek copy kahin aur rakhta hai.

## Hal tak pahuncho

### Example 1: do disk sizes par rebuild

Maan lo disks saal me 4% fail hoti hain aur har ghante 100 GB bharti hain. 5 TB ki disk ko 50 ghante lagte hain, 20 TB ki disk ko 200 ghante. Us samay me doosri copy ke fail hone ka chance badi disk par chaar guna hai.

**Kyun ye example?** Copies utni hi hain, phir bhi wahan suraksha chaar guna kam hai, jabki dono disks ka failure rate ek hai.

### Brute force

5 types, copies ki 4 gintiyan aur 1000 disks milakar har case me 20000 design bante hain.

### Optimal

Type aur copies tay hote hi loss bhi tay ho jaata hai, sirf disks ki ginti chunni bachti hai. Zaroorat se zyada disks ka koi faayda nahi, isliye sabse kam lo jinme saara data aa jaaye aur har copy alag disk par rahe. Zyada se zyada 20 design bachte hain. Har ek ko simulator me chalao aur jo tike unme sabse sasta rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(types · copies) hai aur extra space O(1) hai.

Aam galti: Disk ko TB ke daam se aur copies ko aadat se chunna. Dono saath chalte hain: sasti badi disk poori ek copy ka kharcha badha sakti hai.

**Copies ki suraksha rebuild ke samay par tiki hai, isliye sirf copies nahi, rebuild ke ghante bhi gino.**
