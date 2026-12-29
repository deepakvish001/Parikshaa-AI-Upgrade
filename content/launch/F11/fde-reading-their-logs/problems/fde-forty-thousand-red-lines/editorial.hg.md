## Samasya

**Error lines ki deewar ko alag-alag errors ki chhoti list banao, unke size aur pehle moment ke saath.**

```text
Input
1
{"lines": [{"at": "09:15:02", "text": "queue full: 512"}, {"at": "09:15:02", "text": "order 5521 refused: price 1,820.50 too high"}, {"at": "09:15:03", "text": "order 77 refused: price 96 too high"}, {"at": "09:15:04", "text": "queue full: 9"}, {"at": "09:15:09", "text": "order 78 refused: price 96.5 too high"}], "top": 1}

Output
{"groups": [{"count": 3, "example": "order 5521 refused: price 1,820.50 too high", "first": "09:15:02", "pattern": "order # refused: price # too high"}], "kinds": 2, "rest": 2}
```

Teen refusals ka pattern ek hai aur wo sabse bada group hain. Doosre group mein do lines hain, aur wahi `rest` hain.

## Samasya samjho

- Pattern sirf key hai; example mein asli text rehta hai.
- `first` pehli line ka time hai, kyunki lines time ke kram se aati hain.
- `kinds` saare groups ginta hai, jo nahi dikhaye wo bhi.

> **Note:** Jo pattern zyada chhupaye wo utna hi bura hai jitna kam chhupane wala. Hamesha ek example dikhao, taaki customer apna case pehchaane.

## Hal tak pahuncho

### Example 1: teen messages wala gateway

`E7 at 12.5` `E7 at #` banta hai: 7 letter ke baad hai, 12.5 ek number hai. `E7 at 3` ka pattern wahi hai. `E8 at 3` doosra group hai, kyunki code alag hai.

**Kyun ye example?** Ek hi line dono rules dikhati hai: letter ke baad ka number rehta hai, akela number jaata hai.

### Brute force

Pattern letter-letter banao aur groups ki list mein dhoondo. Hazaaron groups hon to har line un sab se guzarti hai.

### Optimal

Pehle quotes wale hisse badlo. Phir ek expression har poora number dhoondhe, andar ke dot aur comma samet, aur usse pehle ke character se faisla ho. Pattern ki key wala dict groups ko dikhne ke kram mein rakhta hai. Size par stable sort barabar groups ko usi kram mein chhodta hai.

## Code likho

Input padho, `group_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length + g log g) per case hai aur extra space O(g) hai.

Aam galti: Digit-digit badalna. Tab `9` aur `10` se `#` aur `##` bante hain, aur ek error ke kai groups ho jaate hain.

**Chaalis hazaar lines aksar paanch errors hoti hain.**
