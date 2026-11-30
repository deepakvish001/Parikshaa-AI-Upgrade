The input is a **stream**: one long piece of text that your program reads from the start to the end, a little at a time. The judge puts the whole test input there before your program starts.

Think of a reading finger that moves along the text. Each read takes the next piece and moves the finger past it. **It never moves back.** If you read the second number first by mistake, there is no way to go back for the first one.

For example, this input:

```text
5 8
Asha
```

is really the characters `5`, space, `8`, newline, `A`, `s`, `h`, `a`, newline. Spaces and newlines separate the pieces. When you read a number or a word, the reader skips any spaces and newlines in front of it, then takes the characters up to the next space or newline.
