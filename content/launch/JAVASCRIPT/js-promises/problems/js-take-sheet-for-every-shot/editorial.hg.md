## Samasya

**Har entry ka outcome kaise report karein, chahe kuch entries ek se zyada baar bolein?**

```text
Input    Output
3 3      ready 2
v 5      ok:5 ok:8 no:2
p
p
3 no 2
2 ok 8
3 ok 4
```

Number 5 turant taiyaar hai. Baaki do events 1 aur 2 par settle hoti hain, to report tab poori hai, aur teesra event kuch nahi badalta.

## Samasya samjho

- Yahan rejection bhi ek result hi hai; bahar wala promise kabhi fail nahi hota.
- "Ek baar settle" asli promises par lagta hai, par thenable bas ek method wala object hai.
- Array entries ke order mein hota hai, khatam hone ke order mein nahi.

> **Note:** koi entry na ho to khud resolve karna padta hai.

## Hal tak pahuncho

### Example 1: dohrane wala radio

Do units lo, ek radio aur ek promise. Dono ko lapeto. Radio do baar "ok 4" kehta hai. Wrapper promise pehli baat leta hai aur doosri chhod deta hai, to tumhara handler ek baar chalta hai aur ek entry abhi baaki hai. Jab promise 6 ke saath fail hota hai, ginti zero hoti hai aur report `ok:4 no:6` hai.

**Kyun ye example?** handler do baar chalta to doosri unit ke chup rehte hi ginti zero ho jaati.

### Brute force

`try` aur `catch` ke andar `await` wala loop sahi strings deta hai, kyunki `await` bhi thenable ko lapetta hai. Par wo har entry se uski baari aane par hi poochta hai, to thenable se der se judta hai.

### Optimal

`n` size ka array aur ek counter rakho. Har entry par `Promise.resolve(item).then` call karo. Dono handlers entry ke index par likhte hain aur counter ghatate hain; zero par resolve. `Promise.resolve` thenable ka `then` tumhare liye ek baar call karta hai, aur naya promise sirf ek baar state badalta hai, to dohrana aur throw language sambhal leti hai.

## Code likho

Input padho, `reportAll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `item.then` seedha call karna, jisse shor wala thenable counter ko baar baar ghata deta hai.

**Thenable par bharosa mat karo; use `Promise.resolve` ko do.**
