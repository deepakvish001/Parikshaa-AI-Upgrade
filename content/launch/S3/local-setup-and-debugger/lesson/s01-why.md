So far you have typed code into the Parikshaa editor and pressed Run. But some bugs hide. A program can pass the 2 sample tests and still read past the end of an array, add to a variable that was never set, or overflow an `int`. The judge then says "Wrong Answer" or "Runtime Error", and nothing more.

On your own computer you get 3 tools the judge cannot give you:

- a **debugger**, which stops the program on any line and shows every variable;
- **warnings and sanitizers**, which turn a silent bug into a message with a line number;
- **files and `diff`**, so you can rerun a big test in 1 second and compare outputs exactly.

This chapter sets all 3 up, then shows how to bring your code back to Parikshaa. The setup takes about 30 minutes once; after that each check takes seconds.
