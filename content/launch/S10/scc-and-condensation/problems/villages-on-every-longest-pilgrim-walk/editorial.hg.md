## Samasya

**Ek walk par alag gaon ki sabse badi ginti batao, aur aise saare walks me saanjhe gaon ki ginti.**

```text
Input   Output
6 7     4 3
1 2
2 1
2 3
3 4
2 5
5 4
6 4
```

Group {1,2} ka weight 2 hai. Uske baad gaon 3 aur gaon 5 dono 4 tak le jaate hain, to do walks 4 score karte hain. Unme gaon 1, 2 aur 4 saanjhe hain.

## Samasya samjho

- Walk cheezein dohra sakta hai, to wo poora strongly connected group ghoom sakta hai.
- Isliye best walk jis group me ghusta hai uske saare gaon leta hai.
- Jab do best walks me kuch saanjha na ho to doosra number 0 ho sakta hai.

> **Note:** Kisi ek best walk par hona kaafi nahi. Sawaal saare best walks ka hai.

## Hal tak pahuncho

### Example 1: ek group banaam do akele gaon

Gaon 1 se 2, 2 se 3, aur 3 se 6. Gaon 1 se loop 4, 5 bhi juda hai, jo 6 tak jaata hai. Dono raaste 4 score karte hain. 0 se 4 wali line par gaon 1 0 se 1 dhakta hai, gaon 6 3 se 4, gaon 2 aur 3 1 se 2 aur 2 se 3, aur loop 1 se 3. Sirf 1 aur 6 ka tukda akela hai, to jawab 4 aur 2 hai.

**Kyun ye example?** Loop gaon 2 ke saath shuru hota hai par gaon 3 se bhi overlap karta hai, to sirf barabar start milana fail hota hai.

### Brute force

Har abhi wale gaon aur dekhe set ke jode ko explore karo. 50000 gaon par ye namumkin hai. Har group hata kar dobara naapna bhi karib 10^9 steps hai.

### Optimal

Groups ko weight wale points bana do; graph acyclic ho jaata hai. `up` wahan khatam hone wala sabse bhaari path hai aur `down` wahan se shuru hone wala, dono me point shaamil. Point best walk par tab hai jab `up + down - size` best score ke barabar ho. Tab wo hamesha `up - size` se `up` tak ka tukda leta hai. Best walk ke points 0 se best tak poori line bina gap ke bharte hain. To agar koi doosra kaam ka point tukde se overlap karta hai, to koi best walk us se hokar jaata hai. Agar koi overlap nahi, to har best walk ko ye point lena padta hai. Coverage difference array aur prefix sums se gino.

## Code likho

Input padho, `bestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:villages-on-every-longest-pilg-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: un saare gaon ko ginna jo kisi best walk par hain.

**Sabse bhaari paths par vertex ka time slot tay hota hai; wo tabhi zaroori hai jab slot me koi aur na ho.**
