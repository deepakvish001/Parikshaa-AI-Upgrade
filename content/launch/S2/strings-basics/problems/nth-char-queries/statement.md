You get a shelf code `s`, such as `gulmohar`, and `q` questions. Each question is a number `i`. **For each question, print the `i`-th character of `s`, or `OUT` if `s` has fewer than `i` characters.** Counting starts from **1**: the 1st letter is the one at the very front. A question may ask for a place that does not exist, like the 9th letter of `gulmohar`, which has only 8 letters. Then the answer is `OUT`. The 4th letter is asked as the number 4.

Write the function `nthChar(s, i)`. It gets the code and the number `i`, and returns the character as a string of length 1, or the word `OUT`. The program around it reads the questions and prints what your function returns.

A question can be as big as `10^9`, far past the end of the code. Capital and small letters are different characters: print each one exactly as it is.
