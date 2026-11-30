When Java hits a runtime error, it prints an **exception** and a **stack trace**:

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.main(Main.java:5)
```

- `ArithmeticException` is the **kind** of problem: something went wrong in arithmetic.
- `/ by zero` is the **detail**: a division by zero.
- `at Main.main(Main.java:5)` is **where**: in the method `main` of the class `Main`, at line 5 of the file.

Go to that line and ask which value was zero. Later in the course you will meet two more exceptions: `ArrayIndexOutOfBoundsException` (reading outside an array, S2) and `NullPointerException` (using an object that is not there, S3). They read the same way: kind, detail, line.
