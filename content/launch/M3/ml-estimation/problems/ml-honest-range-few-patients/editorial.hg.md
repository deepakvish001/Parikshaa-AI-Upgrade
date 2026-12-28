## Samasya

**Kai clinics ke liye asli share ki plain aur honest range do.**

```text
Input     Output
1         0.000000000 0.000000000 0.000000000 0.500000000
4 2.00    1.000000000 1.000000000 0.428571429 1.000000000
0 3 2 0   0.000000000 1.000000000 0.146446609 0.853553391
4 3 4 0   0.000000000 1.000000000 0.000000000 1.000000000
```

3 mein se 3 theek hon to plain error 0 hai, par `z` = 2 wale rule se asli share 3/7 bhi aisa hafta de sakta hai, isliye honest range wahin se shuru hoti hai.

## Samasya samjho

- `z` batata hai ki kitne standard errors tak ka gap maana jaata hai.
- Har share $p$ apni error laata hai, aadhe par sabse badi aur dono siron par 0.
- Bina patient wali clinic ka apna alag rule hai.

> **Note:** Honest range ko Wilson interval kehte hain. Bade `n` par dono ranges lagbhag barabar hain.

## Hal tak pahuncho

### Example 1: ek chhoti clinic

2 mein se 1 theek aur `z` = 2 lo. Square karne par (0.5 - p)² = 2p(1 - p), yaani 3p² - 3p + 0.25 = 0. Roots 0.0918 aur 0.9082 hain. Plain range 0.5 ± 0.707 hai, jo kat kar 0 aur 1 banti hai.

**Kyun ye example?** Isme dikhta hai ki square ki hui condition aise numbers ban jaati hai jo koi bhi solve kar le.

### Brute force

Dikhe hue share se bahar ki taraf interval aadha karte jao jab tak condition toote. Ye sahi hai, par har clinic par kareeb 160 checks lagte hain, ek ek clinic karke.

### Optimal

Condition ke dono taraf positive hain, isliye square karo. $w = z^2 / n$ ho to ye `(1 + w) p² - (2p̂ + w) p + p̂² = 0` hai. Roots ka beech `(p̂ + w / 2) / (1 + w)` hai; pahunch `z · sqrt(p̂(1 - p̂) / n + z² / (4n²))` bata wahi `1 + w`. Arrays se saari clinics ek saath ho jaati hain; jahan `n` 0 hai wahan 1 rakh do aur ant mein un rows ko badal do.

## Code likho

Input padho, `two_ranges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) hai aur extra space O(r) hai.

Aam galti: Range ko dikhe hue share ke beech mein hi rakhna. Beech aadhe ki taraf khiskta hai, aur kam patients par sabse zyada.

**Har possible share se uski apni error poocho, dikhe hue share ki nahi.**
