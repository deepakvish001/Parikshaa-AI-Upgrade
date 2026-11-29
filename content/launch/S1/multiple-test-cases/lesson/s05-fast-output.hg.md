t 10^4 tak aur 2 * 10^5 tak numbers ke saath, input aur output ki speed maayne rakhne lagti hai. C++ me kuch chhoti aadatein bada fark laati hain:

```cpp
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read with cin and print with cout as usual
}
```

- `ios::sync_with_stdio(false);` `cin` aur `cout` ko C ke `scanf` aur `printf` ka intezaar karna band karwa deta hai, isliye wo kaafi tez ho jaate hain. Is line ke baad sirf `cin` aur `cout` use karo; `scanf` ya `printf` mat milaao.
- `cin.tie(nullptr);` har `cin` se pehle `cout` ko bahar dhakelna band karta hai.
- `"\n"` chhaapo, `endl` nahi. `endl` har baar **flush** bhi karta hai (output turant bahar bhejta hai): 10^4 jawab, 10^4 dheeme flush. `"\n"` sirf line khatam karta hai.

Java me `In` class pehle se `BufferedReader` ke saath tez padhti hai; bade inputs par `Scanner` bahut dheema hai. Output ke liye, is stage me har case ka ek `System.out.println` theek hai (t <= 10^4). Bada output pehle bana kar ek baar chhaapna S2 me aata hai (`string-building-and-lines`).
