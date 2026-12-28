## Samasya

**Do raaston wale block ko theek karo, taaki wo aakhri ReLU se pehle judein aur side road ka shape hamesha mile.**

```text
Input               Output
1                   1 2 1 3
1 2 1 3 1 2 1       1.5000 0.0000 3.5000
3 1 6               3.0000 7.0000 6.0000
0 2 1
1 -1
0 0 0 0 1 1 0 0 0
-0.5
1
```

Main road channel 0 mein -1.5, -2.5 aur -2.5 laata hai. Starter inhe pehle 0 par kaat deta hai aur 3, 1, 6 print karta hai, yaani input jaisa tha waisa hi.

## Samasya samjho

- $F(X)$ zero se neeche ho sakta hai; block isi tarah kuch ghata paata hai.
- Output kabhi zero se neeche nahi hota, kyunki block ReLU par khatam hota hai.
- Channels barabar hone ka matlab shape barabar hona nahi: stride bhi mayne rakhta hai.

> **Note:** Shortcut hi bahut gehre networks ko train hone layak banata hai. Gradient us par teen kernels se guzre bina peeche chal sakta hai.

## Hal tak pahuncho

### Example 1: ek jagah, do order

Input 5 hai aur main road -3 deta hai. Pehle jodne par ReLU(2) = 2. ReLU pehle ho to main road 0 ban jaata hai aur jawab 5 hi rehta hai. Kuch bhi seekha jaaye, aisa block sirf jod sakta tha.

**Kyun ye example?** Dono order ka farq dikhane ke liye ek negative number kaafi hai.

### Brute force

Har jagah ko channels aur weights par loops se nikalo. Ye sahi hai aur jaanchne ke liye achha, par asli maps par dheema.

### Optimal

Teeno convolutions rakho, par teesre ke baad ka ReLU hatao. Stride 1 na ho ya channels badlein to `wp` lo, warna khud input. Dono raaste jodo, phir aakhri ReLU lagao. Slice ki zaroorat nahi: shart sahi ho to shapes apne aap milte hain.

## Code likho

Input padho, `shortcut_block` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N H W (M C + 9 M M + O M)) hai aur extra space O(N M H W · 9) hai.

Aam galti: Input ko slice se size mein kaatna. Shapes baith jaate hain, koi error nahi aata, aur block photo ka galat hissa jodta hai.

**Pehle jodo, baad mein modo; aur jab slice kisi shape error ko chup kara de, to poocho ki error kya kehna chahta tha.**
