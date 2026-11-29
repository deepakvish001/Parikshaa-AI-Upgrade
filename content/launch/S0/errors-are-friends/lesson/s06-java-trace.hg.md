Jab Java ko runtime error milta hai, wo ek **exception** aur ek **stack trace** chhaapti hai:

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.main(Main.java:5)
```

- `ArithmeticException` dikkat ki **kism** hai: hisaab me kuch galat hua.
- `/ by zero` **detail** hai: zero se bhaag.
- `at Main.main(Main.java:5)` **kahan** hai: class `Main` ke method `main` me, file ki line 5 par.

Us line par jao aur poochho ki kaunsi value zero thi. Course me aage do aur exceptions milenge: `ArrayIndexOutOfBoundsException` (array ke bahar padhna, S2) aur `NullPointerException` (aisa object use karna jo hai hi nahi, S3). Ye bhi aise hi padhe jaate hain: kism, detail, line.
