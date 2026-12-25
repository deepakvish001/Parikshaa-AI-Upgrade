## Samasya

**Sabse kam sawaalon me number dhoondho, jab haan hamesha sach hai aur ek na jhootha ho sakta hai.**

```text
Input     Output
6 4 2 1   2
          4
          3 1 2 3
          4 4 1 2 3
          2 1 2
          1 1
```

Unka number 2 hai. Pehla na jhootha hai, to 1, 2, 3 used numbers ki tarah bache rehte hain. Phir wo haan, haan aur na bolti hain. 1, 2 aur phir akela 1 padhne ke baad sirf 2 bachta hai.

## Samasya samjho

- Haan un saare numbers ko hata deta hai jo list me nahi hain.
- Na kisi number ko tabhi hatata hai jab wo doosri baar aisi list me ho jiska jawab na hai.
- Tumhara number akela bacha hona chahiye.

> **Note:** List range hona zaroori nahi. Numbers ka koi bhi set padh sakte ho.

## Hal tak pahuncho

### Example 1: na kamzor kyun hai

Do numbers, 1 aur 2. Tum 1 padhte ho aur na sunte ho. Number 2 fit hai, aur number 1 bhi fit hai agar ye na jhootha tha. Tum phir 1 padhte ho. Haan matlab 1. Doosra na matlab 2. To do numbers ko do sawaal chahiye.

**Kyun ye example?** Isse dikhta hai ki na ke baad list ke numbers gayab nahi hote. Wo bas used ban jaate hain.

### Brute force

Game ki har state ke liye dono tarah ke numbers ko baantne ka har tareeka try karo. 774 numbers par gintiyon ki jodiyan bahut zyada hain.

### Optimal

Maan lo `a` fresh aur `b` used numbers hain aur `r` sawaal bache hain. Har `a` ke liye bas sabse bada `b` chahiye jo ab bhi ho sakta hai: `room[r][a]`. Hum `x` fresh aur `y` used padhte hain. Haan ke baad `y` `room[r-1][x]` tak ho sakta hai. Na ke baad `b - y + x` `room[r-1][a-x]` tak ho sakta hai. Dono jodo: `b` `room[r-1][x] + room[r-1][a-x] - x` tak ho sakta hai. Best `x` lo aur yaad rakho. Phir is table se khelo: ye har jawab par chalti hai, der se faisla karne wali Nani par bhi.

## Code likho

Input padho, `findNumber` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nani-one-false-no-number-hunt-run]]

Time complexity O(q · n²) hai aur extra space O(q · n) hai.

Aam galti: fresh number ke liye ek fixed weight lena. Uski keemat is par hai ki kitne jawab haan honge, to koi ek weight sahi nahi.

**Jab dono jawab barabar taakat ke nahi, to barabar aadha mat kaato; split compute karo.**
