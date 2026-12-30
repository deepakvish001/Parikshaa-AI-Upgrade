## Samasya

**Nodes, points aur local layer aise chuno ki har node par jagah rahe, aam shaam ko bhi aur ek node ke fail hone par bhi.**

```text
Input
2
{"items": [[1501, 5000], [2622, 900], [3743, 800], [4864, 600], [5985, 500], [7106, 400]], "apps": 20, "ttl_s": 5, "node_rps": 2000, "max_points": 12, "node_price": 100, "local_price": 2, "budget": 320}
{"items": [[1501, 5000], [2622, 900], [3743, 800], [4864, 600], [5985, 500], [7106, 400]], "apps": 20, "ttl_s": 5, "node_rps": 2000, "max_points": 12, "node_price": 100, "local_price": 2, "budget": 230}

Output
{"nodes": 2, "points": 4, "local": 3}
load:ok one_down:ok table:ok cost:ok
null
no design
```

3 items rakhne se 8200 reads 1512 rah jaate hain. Phir points tay karte hain ki 2 nodes unhe baant sakte hain ya nahi.

## Samasya samjho

- Ring item ko ek node deti hai. Item kitna garam hai, ye wo nahi jaanti.
- Node marta hai to uska har point apna hissa agle point ko de deta hai. Kai points hon to hisse kai nodes par jaate hain.
- Local layer sabse garam items ko ring se hata deti hai, par har app server phir bhi unhe `ttl_s` seconds me ek baar maangta hai.

> **Note:** Hash ek formula hai, isliye ring har baar wahi hoti hai. Jo kismat lagta hai use festival se pehle aazmaya ja sakta hai.

## Hal tak pahuncho

### Example 1: rakha hua item phir bhi kitna leta hai

Maan lo 60 app servers ek item 4 seconds tak rakhte hain. Ring ko har second uske 60 / 4 = 15 reads dikhte hain, chahe page har second 1000 log dekhein ya 100000.

**Kyun ye example?** Isiliye sabse garam items wahan jaate hain: har item ka daam wahi hai, par pehle wale sabse zyada reads hataate hain.

### Brute force

Nodes ki 12, points ki 40 ginti aur 21 local layers lagbhag 10000 design hain. Har ek ek baar aam shaam ke liye chalta hai aur ek baar har us node ke liye jo fail ho sakta hai.

### Optimal

Dekho ki kaunsa number kya bigaad sakta hai. Badi local layer sirf paisa leti hai: koi node zyada busy nahi hota. Isliye nodes ki har ginti ke liye bache hue budget se sabse badi lo, aur wo loop gaya. Points ka daam sirf table me jagah hai, par isi ring par zyada points bure bhi ho sakte hain, isliye har ginti aazmao. Pehle aam load dekho; wo jaldi hota hai aur zyada tar design failures chalane se pehle hi hata deta hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(nodes · points) runs of the simulator hai aur extra space O(nodes · points) hai.

Aam galti: Garam key ke khilaaf nodes khareedna. Akele video segment par 5000 reads hon aur node 2000 le, to baarahva node bhi teesre jitna hi bekaar hai.

**Virtual nodes keys phailate hain, reads nahi: node se zyada garam key ka jawab ring se pehle hi dena padta hai.**
