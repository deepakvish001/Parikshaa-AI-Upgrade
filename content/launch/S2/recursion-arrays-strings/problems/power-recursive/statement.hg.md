Kendriya Vidyalaya ke maths club me Ms. Iyer board par numbers `b` aur `e` ke jode likhti hain aur **`b` ki power `e`** poochhti hain. Base `b` **negative** bhi ho sakta hai, aur jawab bahut bade ho jaate hain, isliye club sirf remainder likhta hai: **`b^e` modulo `1000000007` print karo**, `0` se `1000000006` tak ke ek number ki tarah.

Tumhe `t` jode milte hain. Isse ek recursive function se likho, bina loop ke:

- `powMod(b, e)` `b^e % 1000000007` lautata hai, aise base `b` ke liye jo pehle se `0` aur `1000000006` ke beech hai.
- Base case `e == 0` hai: har `b` ke liye `b^0 = 1`, `b = 0` ke liye bhi.
- Recursive case me `powMod(b, e) = b · powMod(b, e - 1) % 1000000007`, 64-bit numbers ke saath.
- **Pehli call se pehle**, negative `b` ko `0 .. 1000000006` me laao. C++, Java aur JavaScript me `-2 % 1000000007` `-2` hai, isliye `(b % 1000000007 + 1000000007) % 1000000007` lo.

Recursion zyada se zyada 5001 calls gehri jaati hai.
