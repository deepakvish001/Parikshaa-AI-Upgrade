## Samasya

**Kaunsa decorator har call log kare aur function ka apna naam aur help text bhi bachaye?**

```text
Input   Output
2       -> fare(5)
F 5     <- fare 20
S 3 2   -> seat(3, 2)
        <- seat 3B
```

Har call pehle ek line aur baad mein ek line print karti hai. Values 20 rupaye aur seat `3B` hain.

## Samasya samjho

- Jo call raise kare uski `<-` line nahi hoti; `!!` line hoti hai.
- Exception program tak pahunchni chahiye, jo `rejected` print karta hai.
- Help decorated function ka `__name__` aur `__doc__` padhti hai.

> **Note:** extra kaam ke bina ye dono wrapper ke hote hain, tumhare function ke nahi.

## Hal tak pahuncho

### Example 1: ek rejected seat

`seat(0, 2)` call karo. Wrapper `-> seat(0, 2)` print karta hai aur asli function call karta hai, jo `ValueError` raise karta hai. `except` wala hissa `!! seat` print karta hai aur khaali `raise` karta hai. Program error pakad kar `rejected` print karta hai.

**Kyun ye example?** isse dikhta hai ki gadbad hone par teeno lines ka order kya hai.

### Brute force

Main program mein har call ke aas paas `print` lines likho aur naam ek table mein rakho. Phir naya function ya badla docstring kai jagah edit maangta hai.

### Optimal

Logging ko ek wrapper mein rakho. Us par `@functools.wraps(fn)` lagao taaki wo `fn` ka naam aur docstring le le. Arrow line print karo, `try` mein `fn` call karo, `except` mein `!!` print karke dobara `raise`. Normal call ke baad value print karke return karo.

## Code likho

Input padho, `logged` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `wraps` bhoolna; har log sahi dikhta hai, par help screen `wrapper: None` bolti hai.

**Decorator apna kaam jode aur baaki sab waisa hi chhode.**
