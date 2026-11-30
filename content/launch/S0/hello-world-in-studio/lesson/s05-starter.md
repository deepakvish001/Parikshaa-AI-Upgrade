In S0 and S1, every problem gives you a **starter** with the input already read into named variables. You write only the part marked `yahan likho` ("write here").

```cpp
string name;
cin >> name;   // the visitor's name is already read

// yahan likho: print the greeting for name
```

In Java the same starter uses `In in = new In();` and `String name = in.next();`. The `In` class at the bottom of the file does the reading. You can fold it away and forget it for now.

Two rules:

- **Do not delete the lines that read the input.** The judge gives every test through them.
- **Use the variables, not the sample values.** If the sample name is `Asha`, printing `Asha` yourself passes the sample and fails every hidden test.
