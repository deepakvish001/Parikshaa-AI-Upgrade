## Samasya

**Type kiye code ko saaf karke, ant chhod kar sab chhupakar, chaar ke groups mein kaise likhein?**

```text
Input            Output
2                ****-**98-7
3 MS-42 10 987   ****
0 ab12
```

`MS-42 10 987` saaf hokar nau characters banta hai; chhe stars aur `987` ko `****`, `**98` aur `7` mein kaata jaata hai.

## Samasya samjho

- Kuch bhi ginne se pehle separators hatte hain.
- Groups left se shuru hote hain, isliye dikhne wala hissa do groups mein bant sakta hai.

> **Note:** dono sire, kuch na dikhana aur sab dikhana, chalne chahiye.

## Hal tak pahuncho

### Example 1: chhota code

`k = 2` aur `AB-1 234` lo. Spaces aur dashes hatane par `AB1234` milta hai, chhe characters. Chaar chhupte hain, isliye masked text `****34` hai. Chaar ke slices `****` aur `34` dete hain, jo `****-34` ban jaata hai.

**Kyun ye example?** isme dono separators aur chhota aakhri group hai.

### Brute force

Saaf code par loop chalao, position dekh kar star ya asli character likho, aur position chaar ka multiple ho to dash jodo. Sahi hai par ek loop mein do kaam mil jaate hain.

### Optimal

`split(" ").join("")` saare spaces hatata hai, aur yahi `-` ke saath dashes hatata hai. Chhupne wali ginti `length - k` hai, par zero se neeche kabhi nahi. `repeat` stars banata hai aur `slice(hidden)` dikhne wala ant leta hai. Aakhir mein chaar ke slices ikattha karke `-` se jodo.

## Code likho

Input padho, `maskCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: dikhne wale ant ke liye `code.slice(-k)` likhna; `k = 0` par ye poora code deta hai aur raaz board par aa jaata hai.

**`length - k` se aage se gino, aur ginti ko zero se neeche mat jaane do.**
