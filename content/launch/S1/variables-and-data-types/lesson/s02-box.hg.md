**Variable** memory me ek dabba hai jiska ek **naam**, ek **type** aur ek **value** hoti hai.

```cpp
int chapatis = 6;
```

Ye line teen kaam karti hai: ek dabba banati hai jo poora number rakhta hai (`int`), uska naam `chapatis` rakhti hai, aur usme `6` daalti hai. Ise variable **declare** karna aur use **value dena** kehte hain.

Baad me dabbe me nayi value daal sakte ho:

```cpp
chapatis = 9;
```

**Purani value chali gayi.** Dabba ek waqt me ek value rakhta hai. Dhyaan do is baar `int` nahi hai: type sirf ek baar likhte ho, dabba banate waqt. Usi block me dobara `int chapatis = 9;` likhna error hai, kyunki dabba pehle se hai.

`=` ko **"ban jaata hai"** padho, "barabar" nahi. `chapatis = chapatis + 1;` matlab "chapatis apni purani value plus 1 ban jaata hai". Ye maths ka equation nahi hai.
