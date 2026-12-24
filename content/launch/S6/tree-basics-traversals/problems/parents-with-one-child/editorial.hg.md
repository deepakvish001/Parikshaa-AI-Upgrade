## Samasya

**Un logon ko gino jinka theek ek bachcha hai.**

```text
Input             Output
7                 2
1 2 3 4 -1 -1 5
```

1 ke do bachche hain. 2 aur 3 ke ek-ek. 4 aur 5 ke koi nahi. To jawab 2.

## Samasya samjho

- `-1` ko chhod kar har number ek insaan hai.
- Insaan ke 0, 1 ya 2 bachche hote hain.
- Sirf 1 wale gine jaate hain.

> **Note:** Akela bachcha kis side par hai, isse farak nahi padta.

## Hal tak pahuncho

### Example 1: ek akeli shaakh

`6 -1 7 8 9` lo. 6 ka ek bachcha 7 hai. 7 ke do bachche 8 aur 9 hain. Unke koi nahi. Jawab 1.

**Kyun ye example?** Isme akela bachcha right side par hai, jo ek side wala check miss kar dega.

### Brute force

Left aur right children ke arrays banao aur har insaan ke do places me se bhare gino. Ye O(n) hai.

### Optimal

Har insaan par ek baar jao. Dono places milao: ek khaali ho aur doosra nahi, to 1 jodo. Phir maujood bachchon par jao. Leaf ke dono places khaali hain, to wo kuch nahi jodta. Walk har node ko ek baar chhuti hai.

## Code likho

Input padho, `singleParents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parents-with-one-child-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khaali place wale har insaan ko gin lena, jisse leaf bhi gine jaate hain.

**Ek child yaani dono sides alag jawab dein.**
