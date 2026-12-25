## Samasya

**Ranks 1 se n ko gole me aise rakho ki padosi antar ka jod theek S ho.**

```text
Input   Output
8 24    1 5 7 8 2 4 3 6
```

8 saris aur S = 24 me ek peak sirf 14 deta hai, to peaks 4, 6, 8 aur valleys 1, 2, 3 lagte hain. 5 saris aur S = 9 me jawab -1 hai kyunki gole ka jod hamesha even hota hai.

## Samasya samjho

- Jump do padosi ranks ka antar hai.
- Gola sari 1 se padha jata hai.
- `S` 32-bit number se bada ho sakta hai.

> **Note:** Jo saris kisi chadhai ya utraai ke beech me baithti hain wo kuch extra nahi jodti. Sirf peaks aur valleys ginte hain.

## Hal tak pahuncho

### Example 1: chhe saris, jod 14

n = 6 aur S = 14 lo, to aadha 7 hai. Do peaks aur valleys 1 aur 2 se 2 · (6 + p − 3) milta hai, to p = 4. Baaki saris 3 aur 5, 1 se 6 wali chadhai par jaati hain. Gola 1 3 5 6 2 4 hai, jumps 2, 2, 1, 4, 2, 3, jod 14.

**Kyun ye example?** Ek peak sirf 10 deta hai, to doosra mod chahiye, aur isse dikhta hai ki baaki saris kahan jaati hain.

### Brute force

1 se shuru hone wala har order try karo. Wo (n − 1)! order hain.

### Optimal

Jod peaks minus valleys ka dugna hai. Valleys 1..t aur aise peaks lo jinme n ho. Fix t ke liye jod ka aadha n − 1 + (t − 1)² se t(n − t) tak har integer ho sakta hai, kyunki baaki t − 1 peaks ek-ek kadam badhaye ja sakte hain. Agli range is range ke khatam hone ke turant baad tak shuru ho jaati hai, isliye 2n − 2 se floor(n²/2) tak ke saare even jod possible hain. Sabse bada t lo jiski range aadhe par ya usse pehle shuru hoti hai, aakhri peak se badhao, bache beech wale ranks 1 se n wali chadhai par rakho, phir valleys aur peaks baari-baari lagao.

## Code likho

Input padho, `arrangeStand` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-mannequin-stand-exact-pr-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bhool jaana ki odd jod impossible hai, ya gole ki jagah seedhi line ki limit lagana.

**Jab jod theek hona chahiye, to aisi shapes ka parivaar dhoondo jinki ranges bina gap ke judi hon.**
