## Samasya

**Rakhe hue keys aur values ki memory gino, aur diye hue room mein sabse lambi length nikalo.**

```text
Input          Output
1              1.500000 1.000000 2048
2 4 8 16 2 1
1024 3072
```

Ek token 256 bytes leta hai. 3072 jagah ki do shelf 1.5 MB leti hain, jabki notes sirf 1024 + 3072 jagah mein hain, yaani 1 MB.

## Samasya samjho

- 2 key aur value ke liye hai; use bhoole to jawab aadha ho jaayega.
- `kv_heads` query heads se kam ho sakte hain; store sirf key-value heads hote hain.
- Padding kuch nahi rakhti, phir bhi memory leti hai.

> **Note:** Size is baat par nahi tikta ki tokens kya kehte hain, isliye server request shuru hone se pehle hi ye hisaab kar sakta hai.

## Hal tak pahuncho

### Example 1: ek chhota model

3 layers, 2 heads, size 4, 8 bits: 2 x 3 x 2 x 4 x 8 = 384 bits, 48 bytes har token. Lengths 5 aur 2 ke liye 2 x 5 = 10 jagah reserve hoti hain, 480 bytes, aur 7 jagah use hoti hain, 336 bytes.

**Kyun ye example?** Isme reserved aur used jagah saath saath dikhti hain.

### Brute force

Layer by layer aur request by request bits jodo. Ye kaafi tez hai, par closed form chhota hai aur dikhata hai ki kaunsa factor bhaari hai.

### Optimal

Paanch factors multiply karke ek token ke bits nikalo. Shelf ke liye `n` aur sabse badi length se multiply karo, used ke liye lengths ke sum se. Room ko bits mein badlo aur `n` tokens ke kharch se whole-number division karo.

## Code likho

Input padho, `shelf_size` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Aakhri jawab ko nearest number tak round karna. 1365.6 tokens ka matlab 1365 hai: agle token ke liye jagah nahi hai.

**Pehle ek token ke bits; baaki sab ek multiplication ya ek division hai.**
