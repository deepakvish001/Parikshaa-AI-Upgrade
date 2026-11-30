**Worked example: reading the two tabs.** Below is the same tiny program in C++ and in Java. Both print one line. You do not have to understand every word yet; the next chapters explain each part. Look at what is the **same** and what is **different**.

**Step 1: find the line that prints.** In C++ it is `cout << "Roz thoda, roz pakka" << "\n";`. In Java it is `System.out.println("Roz thoda, roz pakka");`. Both put the same words on the screen.

**Step 2: find the starting point.** In C++, the program starts at `int main()`. In Java, it starts at `public static void main(String[] args)` inside `class Main`. Every program in this course has this starting point.

**Step 3: see what is only "wrapping".** The lines `#include <iostream>` and `using namespace std;` in C++, and `public class Main { ... }` in Java, are wrapping. They are the same in almost every program you will write in S0 and S1. The starter code gives them to you.

**Step 4: press Run in both tabs.** The output is exactly the same text. That is the rule of this course: **the two tabs always do the same thing.** If you ever think they differ, read them line by line; the difference will teach you something about the language.

Try this now: change the words inside the quotes in your main language, guess the output, and run it.
