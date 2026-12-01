**Space** ek character hai, letter ki tarah. `Total: 5` me colon ke baad space hai; `Total:5` me nahi. Ye alag outputs hain.

**Newline** line khatam karta hai. C++ me ise `"\n"` se chhaapte ho. Java me `println` ise khud chhaapta hai aur `print` nahi.

| Code (C++) | Output |
|---|---|
| `cout << "A" << "B";` | `AB` |
| `cout << "A" << " " << "B";` | `A B` |
| `cout << "A" << "\n" << "B";` | line 1 par `A`, line 2 par `B` |
| `cout << "A" << "\n\n" << "B";` | `A`, ek khaali line, phir `B` |

Kaam ke niyam:

- **Output ki ek line → uske aakhir me ek newline.**
- Jab values ek line share karein, to unke beech **bilkul ek space** rakho, jab tak statement kuch aur na dikhaaye.
- **Khaali line** wo newline hai jisse pehle kuch nahi. Ise tabhi chhapo jab expected output me ho.
