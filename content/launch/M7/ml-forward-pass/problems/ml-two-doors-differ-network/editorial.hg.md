## Samasya

**Aise weights aur biases chuno ki step neurons ki do layers har pair ke liye bata dein ki uske do sensors alag hain ya nahi.**

```text
Input   Output
2       0
2 1 4   1
0 1     1
0 0     0
0 1     0 1
1 0     1 1
1 1
3 2 2
0 2
1 2
1 0 1
0 0 1
```

Do darwazon ke liye rows 0 1 aur 1 0 par 1 aata hai, aur rows 0 0 aur 1 1 par 0.

## Samasya samjho

- Theek 0 ka sum 1 deta hai, isliye bias ko barabar darwazon ka sum 0 se neeche rakhna hoga.
- Network saari rows ke saare pairs ka jawab ek saath deta hai; tumhe sirf numbers chunne hain.
- Jis pair mein wahi darwaza do baar ho, wahan hamesha 0 aana chahiye.

> **Note:** Isi chhote sawaal ne kabhi akele neuron ki seema dikhayi thi. Koi line rows 0 1 aur 1 0 ko 0 0 aur 1 1 se alag nahi kar sakti.

## Hal tak pahuncho

### Example 1: darwaza p khula, darwaza q band

Pehle hidden neuron ka sum 1 - 0 - 0.5 = 0.5 hai, isliye wo on hai. Doosre ka 0 - 1 - 0.5 = -1.5, isliye off. Output ka 1 + 0 - 0.5 = 0.5: on. Dono darwaze khule hon to hidden sums -0.5 aur -0.5 hain, aur output -0.5: off.

**Kyun ye example?** Isse dikhta hai ki barabar darwaze kat jaate hain, chahe dono khule hon ya dono band.

### Brute force

Har pair aur row ke liye do values seedhe milao. Table sahi milti hai aur jaanch ke liye achhi hai, par ye network nahi hai.

### Optimal

"Alag hain" ka matlab hai "p bina q ke" ya "q bina p ke". Har hissa ek step neuron hai jiske weights 1 aur -1 aur bias -0.5 hai. Output neuron dono ko weight 1 aur bias -0.5 se jodta hai, isliye ek ka on hona kaafi hai. `m` pairs ke liye ye chhote networks saath saath rakho; baaki sab weights 0 hain.

## Code likho

Input padho, `differ_network` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · m + n · k · m) hai aur extra space O(k · m) hai.

Aam galti: Weights ko jodne ke bajay jagah par likh dena. Jab pair ke dono darwaze ek hi hon to 1 aur -1 ko kat kar 0 banna chahiye.

**Hidden layer ek mushkil sawaal ko do aasan sawaalon mein badal deti hai.**
